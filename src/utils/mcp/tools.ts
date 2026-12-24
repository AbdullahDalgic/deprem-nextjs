import { API_URL, SITE_URL } from "@/utils/constants";
import { isoTr } from "@/utils/helpers/date";
import { generateEarthquakeLink, generateNewsLink, generateProvinceLink } from "@/utils/helpers/urls";
import { IEarthquake } from "@/utils/interfaces/earthquakes";
import { IProvinceSummary } from "@/utils/interfaces/provinces";

/** Modelin okuyup düzeltebileceği hata; araç sonucu isError olarak döner. */
export class ToolError extends Error {}

const CACHE_SECONDS = 15;
const TIMEOUT_MS = 10000;
const SOURCE = "Kandilli Rasathanesi";

type Args = Record<string, unknown>;

async function api<T>(path: string, notFoundMessage: string): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}/api${path}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: CACHE_SECONDS },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    throw new ToolError("Deprem verisine şu anda ulaşılamıyor, biraz sonra yeniden deneyin.");
  }
  if (res.status === 404) throw new ToolError(notFoundMessage);
  if (!res.ok) throw new ToolError(`Deprem verisi alınamadı (HTTP ${res.status}), biraz sonra yeniden deneyin.`);
  return res.json();
}

const integer = (args: Args, key: string, min: number, max: number, fallback?: number) => {
  const value = args[key] ?? fallback;
  if (typeof value !== "number" || !Number.isInteger(value) || value < min || value > max) {
    throw new ToolError(`"${key}" ${min} ile ${max} arasında bir tam sayı olmalı.`);
  }
  return value;
};

/** "Çanakkale" → "canakkale", "van" → "van": API'deki il slug'ı. */
const provinceSlug = (args: Args) => {
  const value = args.province;
  if (typeof value !== "string" || !value.trim() || value.length > 50) {
    throw new ToolError('"province" bir il adı olmalı (ör. "Van").');
  }
  return value
    .trim()
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
};

const quake = (e: IEarthquake) => ({
  id: e.eventId,
  magnitude: Number(e.magnitude),
  depth_km: Number(e.depth),
  occurred_at: isoTr(e.eventDate),
  location: e.location,
  province: e.province ?? null,
  latitude: Number(e.lat),
  longitude: Number(e.lng),
  url: SITE_URL + generateEarthquakeLink(e),
});

const limitSchema = {
  type: "integer",
  minimum: 1,
  maximum: 100,
  default: 20,
  description: "Dönecek deprem sayısı",
};

const annotations = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true };

/** Sıra sabit kalmalı: istemciler araç listesini önbelleğe alıyor. */
export const TOOLS = [
  {
    name: "get_recent_earthquakes",
    title: "Son depremler",
    description:
      "Türkiye ve çevresindeki son depremleri yeniden eskiye listeler (Kandilli Rasathanesi). Zamanlar Türkiye saatidir (+03:00).",
    inputSchema: { type: "object", properties: { limit: limitSchema }, additionalProperties: false },
    annotations,
  },
  {
    name: "get_province_earthquakes",
    title: "İle göre depremler",
    description:
      "Bir ildeki son depremleri, son 24 saat / 7 gün / 30 gün sayılarını ve son 30 günün en büyük depremini verir. Yalnızca Türkiye'nin 81 ili; deniz ve yurt dışı dahil değildir.",
    inputSchema: {
      type: "object",
      properties: {
        province: { type: "string", maxLength: 50, description: 'İl adı, ör. "Van" ya da "Çanakkale"' },
        limit: limitSchema,
      },
      required: ["province"],
      additionalProperties: false,
    },
    annotations,
  },
  {
    name: "get_earthquake",
    title: "Deprem ayrıntısı",
    description: "Diğer araçların döndürdüğü id ile tek bir depremin ayrıntısını ve varsa haber bağlantısını verir.",
    inputSchema: {
      type: "object",
      properties: { id: { type: "integer", minimum: 1, description: "Deprem id'si" } },
      required: ["id"],
      additionalProperties: false,
    },
    annotations,
  },
];

const HANDLERS: Record<string, (args: Args) => Promise<object>> = {
  async get_recent_earthquakes(args) {
    const limit = integer(args, "limit", 1, 100, 20);
    // Hep aynı adres: farklı limit'ler önbelleği bölüp API'ye ek istek göndermesin. API eskiden yeniye sıralar.
    const list = await api<IEarthquake[]>("/earthquakes", "Deprem bulunamadı.");
    return { source: SOURCE, earthquakes: list.slice(-limit).reverse().map(quake) };
  },

  async get_province_earthquakes(args) {
    const slug = provinceSlug(args);
    const limit = integer(args, "limit", 1, 100, 20);
    const missing = "İl bulunamadı. Türkiye'nin 81 ilinden birinin adını verin.";
    if (!slug) throw new ToolError(missing);
    const summary = await api<IProvinceSummary>(`/provinces/${slug}`, missing);
    const page = await api<{ data: IEarthquake[] }>(`/provinces/${slug}/earthquakes?limit=100`, missing);
    const { last_24h, last_7d, last_30d } = summary.counts;
    return {
      source: SOURCE,
      province: summary.province.name,
      url: SITE_URL + generateProvinceLink(slug),
      counts: { last_24h, last_7d, last_30d },
      largest_last_30_days: summary.max_30d ? quake(summary.max_30d) : null,
      earthquakes: page.data.slice(0, limit).map(quake),
    };
  },

  async get_earthquake(args) {
    const id = integer(args, "id", 1, Number.MAX_SAFE_INTEGER);
    const data = await api<IEarthquake>(`/earthquakes/${id}`, "Bu id ile deprem bulunamadı.");
    return {
      source: SOURCE,
      ...quake(data),
      news_url: data.news ? SITE_URL + generateNewsLink(data.news) : null,
    };
  },
};

export const hasTool = (name: unknown): name is string =>
  typeof name === "string" && Object.prototype.hasOwnProperty.call(HANDLERS, name);

export async function callTool(name: string, args: Args) {
  try {
    const known = Object.keys(TOOLS.find((t) => t.name === name)?.inputSchema.properties ?? {});
    const unknown = Object.keys(args).find((key) => !known.includes(key));
    if (unknown) throw new ToolError(`Bilinmeyen parametre: "${unknown.slice(0, 50)}".`);

    const result = await HANDLERS[name](args);
    return { content: [{ type: "text", text: JSON.stringify(result) }], structuredContent: result, isError: false };
  } catch (error) {
    if (!(error instanceof ToolError)) console.error(`mcp@callTool ${name}`, error);
    const text = error instanceof ToolError ? error.message : "Beklenmeyen bir hata oluştu.";
    return { content: [{ type: "text", text }], isError: true };
  }
}
