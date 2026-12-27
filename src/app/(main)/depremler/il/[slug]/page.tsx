import AdSlot from "@/components/elements/ads/AdSlot";
import { cache } from "react";
import Link from "next/link";
import dayjs from "dayjs";
import { formatTr, isoTr } from "@/utils/helpers/date";
import "dayjs/locale/tr";
import { notFound } from "next/navigation";
import API from "@/utils/api/apiConfig";
import { fetchDetail } from "@/utils/api/fetchDetail";
import SeoData from "@/utils/helpers/seo";
import Breadcrumb from "@/components/theme/Breadcrumb";
import EarthquakeTable from "@/components/elements/EarthquakeTable";
import SwarmBanner from "@/components/elements/province/SwarmBanner";
import DailyBars from "@/components/elements/province/DailyBars";
import StickyAside from "@/components/elements/province/StickyAside";
import ProvinceMiniMap from "@/components/elements/province/ProvinceMiniMap";
import ProvinceFaults from "@/components/elements/province/ProvinceFaults";
import RegionPicker from "@/components/elements/province/RegionPicker";
import { PROVINCE_OPTIONS } from "@/utils/data/turkeyProvinces";
import DistrictLinks from "@/components/elements/province/DistrictLinks";
import { fetchDistricts } from "@/utils/api/fetchDistricts";
import { PUBLISHER, SITE_URL } from "@/utils/constants";
import {
  absoluteUrl,
  generateEarthquakeLink,
  generateNewsLink,
  generateProvinceLink,
  LOGO_URL,
} from "@/utils/helpers/urls";
import { IEarthquake } from "@/utils/interfaces/earthquakes";
import { IProvinceSummary } from "@/utils/interfaces/provinces";

interface IProvincePage {
  params: Promise<{ slug: string }>;
}

// generateMetadata ve sayfa aynı isteği paylaşır.
const getSummary = cache(async (slug: string) => {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  return fetchDetail<IProvinceSummary>(`/provinces/${slug}`, (data) => !!data?.province?.slug, true);
});

const getEarthquakes = cache(async (slug: string) => {
  const { data } = await API.get(`/provinces/${slug}/earthquakes`, {
    params: { limit: 100 },
    next: { revalidate: 0 },
  });
  return (Array.isArray(data?.data) ? data.data : []) as IEarthquake[];
});

const mag = (value?: number | string | null) => Number(value ?? 0).toFixed(1);
const when = (date?: string | null, format = "D MMMM YYYY HH:mm") =>
  date ? dayjs(date).locale("tr").format(format) : "";

export async function generateMetadata({ params }: IProvincePage) {
  const { slug } = await params;
  const data = await getSummary(slug);
  if (!data) return notFound();

  const { name, locative } = data.province;
  const latest = data.latest
    ? ` Son deprem ${when(data.latest.eventDate, "D MMMM HH:mm")}, büyüklük ${mag(data.latest.magnitude)}.`
    : "";

  return SeoData({
    title: `${name} deprem: son depremler, bugün ${locative} deprem oldu mu?`,
    description: `${locative} son 24 saatte ${data.counts.last_24h}, son 30 günde ${data.counts.last_30d} deprem.${latest} Kandilli Rasathanesi verisiyle dakika dakika güncellenir.`,
    url: generateProvinceLink(slug),
  });
}

export default async function ProvinceHub({ params }: IProvincePage) {
  const { slug } = await params;
  const [data, earthquakes, districts] = await Promise.all([
    getSummary(slug),
    getEarthquakes(slug),
    fetchDistricts(slug),
  ]);
  if (!data) return notFound();

  const { name, locative } = data.province;
  const pageUrl = absoluteUrl(generateProvinceLink(slug));
  const { counts } = data;
  const since = data.data_since ? dayjs(data.data_since).format("YYYY") : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": pageUrl,
    url: pageUrl,
    name: `${name} depremleri`,
    description: `${locative} olan son depremler ve bölge özeti.`,
    inLanguage: "tr-TR",
    dateModified: isoTr(data.latest?.eventDate) || data.generated_at,
    about: {
      "@type": "AdministrativeArea",
      name,
      containedInPlace: { "@type": "Country", name: "Türkiye" },
    },
    isPartOf: { "@type": "WebSite", name: PUBLISHER, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: PUBLISHER,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: LOGO_URL },
    },
  };

  const stats = [
    { label: "Son 24 saat", value: counts.last_24h },
    { label: "Son 7 gün", value: counts.last_7d },
    { label: "Son 30 gün", value: counts.last_30d },
    { label: "Ayda ortalama", value: `~${Math.round(counts.avg_30d)}` },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <Breadcrumb
          breadcrumbCategory="İllere göre depremler"
          breadcrumbCategoryLink={`${SITE_URL}/depremler/il`}
          breadcrumbPostTitle={`${name} depremleri`}
          breadcrumbPostUrl={pageUrl}
        />
      </div>

      <section className="py-6 md:py-8 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-6xl px-4">
          {data.active_swarm && (
            <SwarmBanner swarm={data.active_swarm} locative={locative} />
          )}

          <div className="mb-6">
            <RegionPicker key={slug} provinces={PROVINCE_OPTIONS} province={slug} districts={districts} />
          </div>

          {/* Üst kısım: masaüstünde solda başlık, son deprem ve sayılar, sağda il haritası;
              mobilde harita son deprem kutusu ile sayılar arasında. */}
          <div className="grid grid-cols-12 gap-x-6 lg:grid-rows-[auto_1fr] mb-6">
            <div className="col-span-12 lg:col-span-7">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {name} depremleri
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {locative} olan son depremler. Kandilli Rasathanesi verisi,
                dakika dakika güncellenir.
              </p>

              {/* Son deprem */}
              {data.latest && (
                <Link
                  href={generateEarthquakeLink(data.latest)}
                  className="flex flex-wrap items-center justify-between gap-4 p-4 md:p-5 mb-6 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 hover:border-primary transition-colors"
                >
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-primary mb-1">
                      {locative} son deprem
                    </span>
                    <span className="block font-semibold text-gray-900 dark:text-white">
                      {data.latest.location} · {when(data.latest.eventDate)}
                    </span>
                    <span className="block text-sm text-gray-600 dark:text-gray-400">
                      Derinlik {Number(data.latest.depth).toFixed(1)} km
                    </span>
                  </span>
                  <span className="text-3xl font-bold text-gray-900 dark:text-white">
                    {mag(data.latest.magnitude)}
                  </span>
                </Link>
              )}
            </div>

            <div className="col-span-12 lg:col-span-5 lg:row-span-2 mb-6 lg:mb-0">
              <ProvinceMiniMap
                slug={slug}
                name={name}
                earthquakes={earthquakes}
              />
            </div>

            {/* Sayılar */}
            <div className="col-span-12 lg:col-span-7 self-end grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 gap-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-lg border border-gray-200 dark:border-gray-700 p-4 bg-white dark:bg-gray-900"
                >
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {s.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-12 gap-6 lg:gap-8">
            <main className="col-span-12 lg:col-span-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                {name} son depremler
              </h2>
              {earthquakes.length ? (
                <EarthquakeTable earthquakes={earthquakes} pagination={true} />
              ) : (
                <p className="text-gray-600 dark:text-gray-400">
                  {locative} kayıtlı deprem yok.
                </p>
              )}
              <DistrictLinks province={slug} title={`${name} ilçelerinde depremler`} districts={districts} />
              <AdSlot placement="list" className="mt-6" />
              <ProvinceFaults slug={slug} name={name} />
            </main>

            <StickyAside className="col-span-12 lg:col-span-4 space-y-6">
              <div className="rounded-lg border border-gray-200 dark:border-gray-700 p-4 md:p-5">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  Son 7 gün
                </h2>
                <DailyBars days={data.daily_7d} />
                {data.max_30d && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
                    Son 30 günün en büyüğü:{" "}
                    <Link
                      href={generateEarthquakeLink(data.max_30d)}
                      className="text-primary hover:underline"
                    >
                      {mag(data.max_30d.magnitude)}, {data.max_30d.location} (
                      {when(data.max_30d.eventDate, "D MMMM")})
                    </Link>
                  </p>
                )}
              </div>

              {data.largest.length > 0 && (
                <div className="rounded-lg border border-gray-200 dark:border-gray-700 p-4 md:p-5">
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                    En büyük depremler
                  </h2>
                  {since && (
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                      Deprem Wiki kayıtları ({since} ve sonrası)
                    </p>
                  )}
                  <ol className="space-y-2">
                    {data.largest.map((q) => (
                      <li key={q.eventId}>
                        <Link
                          href={generateEarthquakeLink(q)}
                          className="flex items-center gap-3 text-sm hover:text-primary"
                        >
                          <span className="font-bold w-10 text-gray-900 dark:text-white">
                            {mag(q.magnitude)}
                          </span>
                          <span className="flex-1 text-gray-700 dark:text-gray-300">
                            {q.location}
                            <span className="block text-xs text-gray-500">
                              {when(q.eventDate, "D MMMM YYYY")}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {data.news.length > 0 && (
                <div className="rounded-lg border border-gray-200 dark:border-gray-700 p-4 md:p-5">
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                    {name} deprem haberleri
                  </h2>
                  <ul className="space-y-3">
                    {data.news.map((n) => (
                      <li key={n.id}>
                        <Link
                          href={generateNewsLink(n)}
                          className="text-sm text-gray-800 dark:text-gray-200 hover:text-primary"
                        >
                          {n.title}
                          <span className="block text-xs text-gray-500">
                            {formatTr(n.created_at, "D MMMM YYYY")}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <Link
                href="/depremler/il"
                className="block text-sm font-semibold text-primary hover:underline"
              >
                Diğer iller{" "}
                <i className="fas fa-arrow-right" aria-hidden="true"></i>
              </Link>
            </StickyAside>
          </div>
        </div>
      </section>
    </>
  );
}
