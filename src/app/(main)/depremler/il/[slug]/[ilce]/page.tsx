import { cache } from "react";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import AdSlot from "@/components/elements/ads/AdSlot";
import EarthquakeTable from "@/components/elements/EarthquakeTable";
import RegionPicker from "@/components/elements/province/RegionPicker";
import { PROVINCE_OPTIONS } from "@/utils/data/turkeyProvinces";
import DistrictLinks from "@/components/elements/province/DistrictLinks";
import ProvinceMiniMap from "@/components/elements/province/ProvinceMiniMap";
import { mag, num, when } from "@/components/elements/report/ReportBody";
import Breadcrumb from "@/components/theme/Breadcrumb";
import { fetchDetail } from "@/utils/api/fetchDetail";
import { fetchDistricts } from "@/utils/api/fetchDistricts";
import { PUBLISHER, SITE_URL } from "@/utils/constants";
import { isoTr } from "@/utils/helpers/date";
import { CENTER_SLUG, locative } from "@/utils/helpers/place";
import SeoData from "@/utils/helpers/seo";
import { absoluteUrl, generateDistrictLink, generateEarthquakeLink, generateProvinceLink, LOGO_URL } from "@/utils/helpers/urls";
import { IDistrictSummary } from "@/utils/interfaces/provinces";

interface IDistrictPage {
  params: Promise<{ slug: string; ilce: string }>;
}

// generateMetadata ve sayfa aynı isteği paylaşır.
const getDistrict = cache(async (slug: string, ilce: string) => {
  if (!/^[a-z0-9-]+$/.test(slug) || !/^[a-z0-9-]+$/.test(ilce)) return null;
  return fetchDetail<IDistrictSummary>(`/provinces/${slug}/districts/${ilce}`, (data) => !!data?.district?.slug, true);
});

export async function generateMetadata({ params }: IDistrictPage) {
  const { slug, ilce } = await params;
  const data = await getDistrict(slug, ilce);
  if (!data) return notFound();

  const { name } = data.district;
  return SeoData({
    title: `${name} deprem: son depremler, bugün ${locative(name)} deprem oldu mu?`,
    description: `${data.province.name} ${locative(name)} son 24 saatte ${data.counts.last_24h}, son 30 günde ${data.counts.last_30d} deprem. Son deprem ${when(data.latest.eventDate)}, büyüklük ${mag(data.latest.magnitude)}. Kandilli Rasathanesi verisi.`,
    url: generateDistrictLink(slug, data.district.slug),
    robots: data.listed,
  });
}

export default async function DistrictHub({ params }: IDistrictPage) {
  const { slug, ilce } = await params;
  const [data, districts] = await Promise.all([getDistrict(slug, ilce), fetchDistricts(slug)]);
  if (!data) return notFound();
  // /hatay/antakya → /hatay/merkez: Kandilli bu ilçeleri ayırmıyor.
  if (data.district.slug !== ilce) permanentRedirect(generateDistrictLink(slug, data.district.slug));

  const { province, counts, latest, largest, earthquakes } = data;
  const { name } = data.district;
  const inDistrict = locative(name);
  const pageUrl = absoluteUrl(generateDistrictLink(slug, ilce));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": pageUrl,
    url: pageUrl,
    name: `${name} depremleri`,
    description: `${province.name} ${inDistrict} olan son depremler.`,
    inLanguage: "tr-TR",
    dateModified: isoTr(latest.eventDate) || data.generated_at,
    about: {
      "@type": "AdministrativeArea",
      name,
      containedInPlace: { "@type": "AdministrativeArea", name: province.name },
    },
    isPartOf: { "@type": "WebSite", name: PUBLISHER, url: SITE_URL },
    publisher: { "@type": "Organization", name: PUBLISHER, url: SITE_URL, logo: { "@type": "ImageObject", url: LOGO_URL } },
  };

  const stats = [
    { label: "Son 24 saat", value: counts.last_24h },
    { label: "Son 7 gün", value: counts.last_7d },
    { label: "Son 30 gün", value: counts.last_30d },
    { label: "Son bir yıl", value: counts.last_365d },
  ];
  const box = "rounded-lg border border-gray-200 dark:border-gray-700";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <Breadcrumb
          breadcrumbCategory={`${province.name} depremleri`}
          breadcrumbCategoryLink={absoluteUrl(generateProvinceLink(slug))}
          breadcrumbPostTitle={`${name} depremleri`}
          breadcrumbPostUrl={pageUrl}
        />
      </div>

      <section className="py-6 md:py-8 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="mb-6">
            <RegionPicker key={`${slug}/${ilce}`} provinces={PROVINCE_OPTIONS} province={slug} district={ilce} districts={districts} />
          </div>

          <div className="grid grid-cols-12 gap-x-6 gap-y-6 mb-8">
            <div className="col-span-12 lg:col-span-7">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">{name} depremleri</h1>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {ilce === CENTER_SLUG
                  ? `${province.name} il merkezinde olan son depremler. Kandilli bu kayıtlarda ilçe adı yazmıyor.`
                  : `${province.name} iline bağlı ${inDistrict} olan son depremler.`}{" "}
                {counts.last_24h > 0
                  ? `Son 24 saatte ${counts.last_24h} deprem kaydedildi.`
                  : "Son 24 saatte kaydedilen deprem yok."}{" "}
                Kaynak: Kandilli Rasathanesi.
              </p>

              <Link
                href={generateEarthquakeLink(latest)}
                className={`${box} flex flex-wrap items-center justify-between gap-4 p-4 md:p-5 mb-6 bg-gray-50 dark:bg-gray-900 hover:border-primary transition-colors`}
              >
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-primary mb-1">
                    {inDistrict} son deprem
                  </span>
                  <span className="block font-semibold text-gray-900 dark:text-white">
                    {latest.location} · {when(latest.eventDate)}
                  </span>
                  <span className="block text-sm text-gray-600 dark:text-gray-400">
                    Derinlik {Number(latest.depth).toFixed(1)} km
                  </span>
                </span>
                <span className="text-3xl font-bold text-gray-900 dark:text-white">{mag(latest.magnitude)}</span>
              </Link>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {stats.map((s) => (
                  <div key={s.label} className={`${box} p-4 bg-white dark:bg-gray-900`}>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">{num(s.value)}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-span-12 lg:col-span-5">
              <ProvinceMiniMap slug={slug} name={province.name} earthquakes={earthquakes} />
            </div>
          </div>

          <div className="grid grid-cols-12 gap-6 lg:gap-8">
            <main className="col-span-12 lg:col-span-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{name} son depremler</h2>
              <EarthquakeTable earthquakes={earthquakes} pagination={true} />
              <AdSlot placement="list" className="mt-6" />
              <DistrictLinks
                province={slug}
                title={`${province.name} ilinin diğer ilçeleri`}
                districts={districts.filter((d) => d.slug !== ilce)}
              />
            </main>

            <aside className="col-span-12 lg:col-span-4 space-y-6">
              <div className={`${box} p-4 md:p-5`}>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">En büyük depremler</h2>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                  Deprem Wiki kayıtlarındaki {num(counts.total)} deprem içinde (ilk kayıt: {when(data.data_since, "MMMM YYYY")})
                </p>
                <ol className="space-y-2">
                  {largest.map((q) => (
                    <li key={q.eventId}>
                      <Link href={generateEarthquakeLink(q)} className="flex items-center gap-3 text-sm hover:text-primary">
                        <span className="font-bold w-10 text-gray-900 dark:text-white">{mag(q.magnitude)}</span>
                        <span className="flex-1 text-gray-700 dark:text-gray-300">
                          {q.location}
                          <span className="block text-xs text-gray-500">{when(q.eventDate, "D MMMM YYYY")}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
              <ul className="space-y-2 text-sm font-semibold">
                <li><Link href={generateProvinceLink(slug)} className="text-primary hover:underline">{province.name} depremleri ve fay hatları</Link></li>
                <li><Link href="/fay-hatti-haritasi" className="text-primary hover:underline">Türkiye fay hattı haritası</Link></li>
                <li><Link href="/rehber/deprem-aninda-ne-yapilmali" className="text-primary hover:underline">Deprem anında ne yapılmalı?</Link></li>
              </ul>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
