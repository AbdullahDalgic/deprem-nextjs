import Link from "next/link";
import API from "@/utils/api/apiConfig";
import SeoData from "@/utils/helpers/seo";
import Breadcrumb from "@/components/theme/Breadcrumb";
import { SITE_URL } from "@/utils/constants";
import { generateProvinceLink } from "@/utils/helpers/urls";
import { IProvinceListItem } from "@/utils/interfaces/provinces";
import TurkeyMap from "@/components/elements/province/TurkeyMap";

export async function generateMetadata() {
  return SeoData({
    title: "İllere göre depremler: 81 ilde son depremler",
    description:
      "Türkiye'nin 81 ilinde son depremler, son 30 günün deprem sayısı ve en büyük deprem. Kandilli Rasathanesi verisiyle güncellenir.",
    url: "/depremler/il",
  });
}

export default async function Provinces() {
  const { data } = await API.get("/provinces", { next: { revalidate: 0 } });
  const provinces: IProvinceListItem[] = Array.isArray(data) ? data : [];
  const active = [...provinces]
    .filter((p) => p.count_30d > 0)
    .sort((a, b) => b.count_30d - a.count_30d)
    .slice(0, 10);

  return (
    <>
      <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <Breadcrumb
          breadcrumbCategory="Depremler"
          breadcrumbCategoryLink={`${SITE_URL}/depremler`}
          breadcrumbPostTitle="İllere göre depremler"
          breadcrumbPostUrl={`${SITE_URL}/depremler/il`}
        />
      </div>

      <section className="py-6 md:py-8 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-6xl px-4">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">İllere göre depremler</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Son 30 günde illere göre deprem sayısı. Renk koyulaştıkça deprem sayısı artar; ile dokunarak son depremlerini
            ve bölge özetini görebilirsiniz. Deniz ve yurt dışı depremleri dahil değildir.
          </p>

          {!provinces.length && (
            <p className="text-gray-500 dark:text-gray-400">İl listesi yüklenirken bir sorun oluştu.</p>
          )}

          {provinces.length > 0 && (
            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-12 lg:col-span-9">
                <TurkeyMap provinces={provinces} />
              </div>

              {active.length > 0 && (
                <aside className="col-span-12 lg:col-span-3">
                  <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">En hareketli iller</h2>
                  <ol className="space-y-1">
                    {active.map((p, i) => (
                      <li key={p.slug}>
                        <Link
                          href={generateProvinceLink(p.slug)}
                          className="flex items-center gap-3 rounded-md px-2 py-2 hover:bg-gray-50 dark:hover:bg-gray-900"
                        >
                          <span className="w-4 text-xs text-gray-400">{i + 1}</span>
                          <span className="flex-1 font-medium text-gray-900 dark:text-white">{p.name}</span>
                          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{p.count_30d}</span>
                        </Link>
                      </li>
                    ))}
                  </ol>
                </aside>
              )}
            </div>
          )}

          {/* Tüm iller: klavye/ekran okuyucu ve haritayı kullanmak istemeyenler için kapalı liste. */}
          {provinces.length > 0 && (
            <details className="mt-8 group">
              <summary className="cursor-pointer text-sm font-semibold text-primary">Tüm iller (alfabetik)</summary>
              <ul className="mt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-1 text-sm">
                {provinces.map((p) => (
                  <li key={p.slug}>
                    <Link href={generateProvinceLink(p.slug)} className="text-gray-700 dark:text-gray-300 hover:text-primary">
                      {p.name} <span className="text-gray-400">{p.count_30d}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </section>
    </>
  );
}
