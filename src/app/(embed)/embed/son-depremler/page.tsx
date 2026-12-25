import AutoRefresh from "@/components/elements/embed/AutoRefresh";
import { mag, when } from "@/components/elements/report/ReportBody";
import API from "@/utils/api/apiConfig";
import { SITE_URL } from "@/utils/constants";
import { TURKEY_PROVINCES } from "@/utils/data/turkeyProvinces";
import { absoluteUrl, generateEarthquakeLink, generateProvinceLink } from "@/utils/helpers/urls";
import { IEarthquake } from "@/utils/interfaces/earthquakes";

interface IEmbedPage {
  searchParams: Promise<{ il?: string; adet?: string; tema?: string }>;
}

// Kutu başka sitelerin içinde açılır; tek başına aramada çıkması gerekmez.
export const metadata = { title: "Son depremler - Deprem Wiki", robots: "noindex, follow" };

// tema=sistem: ziyaretçinin cihazı koyu moddaysa koyu. Satır içi çalışır ki kutu önce açık renkte yanıp sönmesin.
const SYSTEM_THEME = `(function(){var m=matchMedia("(prefers-color-scheme: dark)"),f=function(){document.documentElement.classList.toggle("dark",m.matches)};f();m.addEventListener("change",f)})()`;

/** Başka sitelere iframe ile gömülen son depremler kutusu (kod üretici: /sitene-ekle). */
export default async function EmbedQuakes({ searchParams }: IEmbedPage) {
  const { il, adet, tema } = await searchParams;
  const province = TURKEY_PROVINCES.find((p) => p.slug === il);
  // Adresi herkes değiştirebilir: tam sayı, en az 3, en çok 20; sayı değilse 5.
  const limit = Math.min(20, Math.max(3, Math.trunc(Number(adet)) || 5));
  const { data } = await API.get("/earthquakes_list", {
    params: province ? { limit, province: province.slug } : { limit },
    next: { revalidate: 60 },
  });
  const quakes: IEarthquake[] = Array.isArray(data?.data) ? data.data : [];
  const home = province ? absoluteUrl(generateProvinceLink(province.slug)) : SITE_URL;

  return (
    <div className={tema === "koyu" ? "dark" : ""}>
      {tema === "sistem" && <script dangerouslySetInnerHTML={{ __html: SYSTEM_THEME }} />}
      <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700 text-sm">
        <AutoRefresh />
        <h1 className="px-3 py-2 text-base font-bold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700">
          {province ? `${province.name} son depremler` : "Son depremler"}
        </h1>
        {quakes.length === 0 && <p className="px-3 py-4">Depremler şu anda alınamıyor.</p>}
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {quakes.map((q) => (
            <li key={q.eventId}>
              <a
                href={absoluteUrl(generateEarthquakeLink(q))}
                target="_blank"
                rel="noopener"
                className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                <span className={`w-9 text-lg font-bold ${Number(q.magnitude) >= 4 ? "text-red-700 dark:text-red-400" : "text-gray-900 dark:text-white"}`}>{mag(q.magnitude)}</span>
                <span className="flex-1 min-w-0">
                  <span className="block truncate text-gray-900 dark:text-gray-100">{q.location}</span>
                  <span className="block text-xs text-gray-600 dark:text-gray-400">{when(q.eventDate, "D MMMM HH:mm")}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="px-3 py-2 text-xs text-gray-600 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700">
          Veri: Kandilli Rasathanesi ·{" "}
          <a href={home} target="_blank" rel="noopener" className="font-semibold text-primary dark:text-red-400">Deprem Wiki</a>
        </p>
      </div>
    </div>
  );
}
