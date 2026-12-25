import { DISTRICTS } from "../constants/districts";

const ASCII: Record<string, string> = {
  Ç: "C", ç: "C", Ğ: "G", ğ: "G", İ: "I", ı: "I", i: "I", Ö: "O", ö: "O", Ş: "S", ş: "S", Ü: "U", ü: "U",
};

/** Kandilli yazımı: ASCII büyük harf ("Sındırgı" → "SINDIRGI"). */
const kandilliKey = (name: string) =>
  name.trim().replace(/[ÇçĞğİıiÖöŞşÜü]/g, (c) => ASCII[c]).toUpperCase();

const DISTRICT_BY_KEY = new Map(DISTRICTS.map((name) => [kandilliKey(name), name]));

/**
 * "YALINDUZ-MURADIYE (VAN)" → { place: "YALINDUZ", district: "Muradiye" }.
 * Tek adlı kayıtta ("GULUMUSAGI (MALATYA)") adın köy mü ilçe mi olduğu bilinemez; ilçe sayılmaz.
 */
export const districtOf = (location?: string | null): { place: string; district: string | null } => {
  const name = (location ?? "").replace(/\s*\([^)]*\)?\s*$/, "").replace(/-\s*$/, "").trim();
  const dash = name.lastIndexOf("-");
  if (dash > 0) {
    const district = DISTRICT_BY_KEY.get(kandilliKey(name.slice(dash + 1)));
    if (district) return { place: name.slice(0, dash).trim(), district };
  }
  return { place: name, district: null };
};

/** İlçe adresi: "Sındırgı" → "sindirgi". Backend'deki DistrictHubService::slug ile aynı kural. */
export const districtSlug = (name: string) =>
  kandilliKey(name).replace(/[ÂâÎî]/g, (c) => ("Ââ".includes(c) ? "A" : "I")).toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** İl merkezinin ilçe sayfası: Kandilli merkez köylerinde ilçe yazmaz ("ODABASI-(HATAY)"). */
export const CENTER_SLUG = "merkez";

/** İlçe seçim ve bağlantılarında görünen ad: "Antakya ve Defne (merkez)", "Bolu Merkez", "Samandağ". */
export const districtLabel = ({ slug, name }: { slug: string; name: string }) =>
  slug === CENTER_SLUG && !name.endsWith("Merkez") ? `${name} (merkez)` : name;

/** Konumun ilçe sayfası. Backend'deki DistrictHubService::slugOf ile aynı kural; yalnızca il kayıtlarında çağrılır. */
export const districtPageOf = (location: string | null | undefined, province: { slug: string; name: string }) => {
  const body = location?.match(/^([^()]+)\(/)?.[1].trim();
  if (!body) return null;
  const parts = body.split("-");
  const last = parts[parts.length - 1];
  const slug = districtSlug(last);
  const center = { slug: CENTER_SLUG, name: `${province.name} merkez` };
  if (!slug || slug === province.slug) return center;
  const name = DISTRICT_BY_KEY.get(kandilliKey(last));
  if (name) return { slug, name };
  return parts.length === 1 ? center : null;
};

/** Tamlama olan adlar: "Kuşadası'nda", "Nurdağı'nda"; "Develi'de", "Dereli'de" ve "İnönü'de" tamlama değildir. */
const COMPOUND = /(pazarı|özü|düzü|dağı|adası|başı|hanı|altı|önü|burnu|madeni|yeri|yolu|şehri|içi|yüzü|ereğlisi|eli)$/;
const NOT_COMPOUND = new Set(["Develi", "Dereli", "İnönü", "Tunceli", "Kocaeli"]);

/** Bulunma hâli: Malatya'da, Kars'ta, Kuşadası'nda. Backend'deki PlaceNameService::locative ile aynı kural. */
export const locative = (name: string) => {
  const lower = name.toLocaleLowerCase("tr");
  const lastVowel = lower.match(/[aeıioöuü]/g)?.pop() ?? "a";
  const vowel = "eiöü".includes(lastVowel) ? "e" : "a";
  if (COMPOUND.test(lower) && !NOT_COMPOUND.has(name)) return `${name}'nd${vowel}`;
  return `${name}'${"çfhkpsşt".includes(lower.slice(-1)) ? "t" : "d"}${vowel}`;
};
