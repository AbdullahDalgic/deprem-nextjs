import AdSlot from "@/components/elements/ads/AdSlot";
import { cache } from "react";
import { PUBLISHER, SITE_URL } from "@/utils/constants";
import Link from "next/link";
import { fetchDetail } from "@/utils/api/fetchDetail";
import dayjs from "dayjs";
import { isoTr } from "@/utils/helpers/date";
import Zoom from "react-medium-image-zoom";
import LastNewsRightBar from "@/components/elements/news/LastNewsRightBar";
import EarthquakeDataTableMini from "@/components/elements/earthquake/EarthquakeDetailTableMini";
import SeoData from "@/utils/helpers/seo";
import ShareLeftSide from "@/components/elements/share/ShareLeftSide";
import ShareBottomSide from "@/components/elements/share/ShareBottomSide";
import Breadcrumb from "@/components/theme/Breadcrumb";
import { notFound } from "next/navigation";
import {
  absoluteUrl,
  generateEarthquakeLink,
  generateNewsLink,
  generateDistrictLink,
  generateProvinceLink,
  generateDailyReportLink,
  generateSearchLink,
  generateImageUrl,
  LOGO_URL,
} from "@/utils/helpers/urls";
import {
  earthquakeCanonicalPath,
  earthquakeDescription,
  earthquakeMetaImage,
  earthquakeTitle,
} from "@/utils/helpers/earthquakeHelper";
import { districtPageOf } from "@/utils/helpers/place";
import { IEarthquake } from "@/utils/interfaces/earthquakes";
import Image from "next/image";
import { PiEyesFill } from "react-icons/pi";

interface IEarthquakePage {
  params: Promise<{
    folder: string;
    id: string;
  }>;
}

// generateMetadata ve sayfa aynı isteği paylaşır: API'ye tek istek, görüntüleme tek sayılır.
const getEarthquake = cache(async (folder: string, id: string) => {
  return fetchDetail<IEarthquake & Record<string, any>>(
    `/earthquakes/${folder}/${id}`,
    (data) => !!(data?.id || data?.eventId)
  );
});

export async function generateMetadata({ params }: IEarthquakePage) {
  const { id, folder } = await params;
  const data = await getEarthquake(folder, id);

  if (!data) return notFound();

  return SeoData({
    title: earthquakeTitle(data),
    description: earthquakeDescription(data),
    url: earthquakeCanonicalPath(data, generateEarthquakeLink(data)),
    image: earthquakeMetaImage(data),
  });
}

export default async function EarthquakeData({ params }: IEarthquakePage) {
  const { id, folder } = await params;
  const data = await getEarthquake(folder, id);
  dayjs.locale("tr");

  if (!data) {
    return notFound();
  }

  const pageUrl = absoluteUrl(generateEarthquakeLink(data));
  const newsUrl = data.news?.slug ? generateNewsLink(data.news) : null;
  const metaImage = earthquakeMetaImage(data);
  const title = earthquakeTitle(data);
  const description = earthquakeDescription(data);
  const district =
    data.province && data.region_slug
      ? districtPageOf(data.location, { slug: data.region_slug, name: data.province })
      : null;

  // Deprem için zengin sonuç tipi yok; sayfayı ve konumu doğru tanımlamak yeterli.
  // (Eski SpecialAnnouncement/Event şemaları yanlış tipti.)
  // Büyüklük, derinlik ve oluş zamanı metinden çıkarılmak zorunda kalmasın diye konuma ayrı alan olarak eklenir.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": pageUrl,
    url: pageUrl,
    name: title,
    description: description,
    inLanguage: "tr-TR",
    datePublished: data.created_at || isoTr(data.eventDate),
    primaryImageOfPage: metaImage,
    temporalCoverage: isoTr(data.eventDate),
    about: {
      "@type": "Place",
      name: data.location || "",
      geo: {
        "@type": "GeoCoordinates",
        latitude: Number(data.lat) || 0,
        longitude: Number(data.lng) || 0,
      },
      additionalProperty: [
        { "@type": "PropertyValue", name: "Deprem büyüklüğü", value: Number(data.magnitude) },
        {
          "@type": "PropertyValue",
          name: "Deprem derinliği",
          value: Number(data.depth),
          unitCode: "KMT",
          unitText: "km",
        },
        { "@type": "PropertyValue", name: "Oluş zamanı", value: isoTr(data.eventDate) },
        { "@type": "PropertyValue", name: "Veri kaynağı", value: data.provider || "Kandilli Rasathanesi" },
      ],
    },
    isPartOf: {
      "@type": "WebSite",
      name: PUBLISHER,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: PUBLISHER,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: LOGO_URL,
      },
    },
    ...(newsUrl ? { relatedLink: absoluteUrl(newsUrl) } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <Breadcrumb
          breadcrumbCategory={"Depremler"}
          breadcrumbCategoryLink={`${SITE_URL}/depremler`}
          breadcrumbPostUrl={pageUrl}
          breadcrumbPostTitle={title}
        />
      </div>

      <section className="py-6 md:py-8 bg-white dark:bg-gray-950">
        <div className="relative">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="relative grid grid-cols-12 gap-6 lg:gap-8">
              {/* Sol Sidebar - Paylaş düğmeleri: içeriğin soluna bağlı; yanda yer yoksa alttaki düğmeler görünür */}
              <div className="hidden min-[1400px]:block absolute top-0 right-full mr-4">
                <div className="sticky top-24">
                  <ShareLeftSide canonical={pageUrl} title={title} />
                </div>
              </div>

              {/* Ana İçerik */}
              <main className="col-span-12 lg:col-span-8">
                <article className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                  {/* Başlık ve Meta Bilgiler */}
                  <div className="px-6 md:px-8 pt-6 md:pt-8 pb-5 md:pb-6 border-b border-gray-200 dark:border-gray-700">
                    <h1 className="text-2xl md:text-1xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-4 leading-snug">
                      {title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <i className="far fa-calendar-alt text-primary"></i>
                        <time dateTime={isoTr(data?.eventDate)} className="font-medium">
                          {dayjs(data?.eventDate).format("DD MMMM YYYY")}
                        </time>
                        <span className="text-gray-400 dark:text-gray-600">•</span>
                        <time dateTime={isoTr(data?.eventDate)} className="font-medium">
                          {dayjs(data?.eventDate).format("HH:mm")}
                        </time>
                      </div>
                      {data.views ? (
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                          <PiEyesFill className="text-lg text-primary" />
                          <span className="font-medium">{data.views} Okuma</span>
                        </div>
                      ) : null}
                    </div>
                  </div>

                  {/* Harita Görseli (varsa) */}
                  {(data as any)?.map_image_path && (
                    <div className="relative w-full bg-gray-100 dark:bg-gray-700 overflow-hidden cursor-zoom-in">
                      <div className="max-h-96 md:max-h-[400px] lg:max-h-[450px] overflow-hidden">
                        <Zoom>
                          {/* <Image
                            src={generateImageUrl((data as any).map_image_path)}
                            alt={`${data.location} Deprem Haritası`}
                            width={1200}
                            height={600}
                            className="w-full h-auto object-cover"
                            priority
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 800px"
                          /> */}
                          <img
                            src={generateImageUrl((data as any).map_image_path)}
                            alt={`${data.location} Deprem Haritası`}
                            className="w-full h-auto object-cover"
                          />
                        </Zoom>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center pb-2 pointer-events-none">
                        <span className="text-white text-xs font-medium flex items-center gap-2">
                          <i className="fas fa-search-plus"></i>
                          Tam ekran için tıklayın
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Açıklama */}
                  <div className="px-6 md:px-8 py-6 md:py-8">
                    <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                      {description}
                    </p>

                    {newsUrl && (
                      <Link
                        href={newsUrl}
                        className="flex items-center justify-between gap-4 p-4 mb-6 rounded-lg border border-primary/30 bg-primary/5 hover:bg-primary/10 transition-colors"
                      >
                        <span>
                          <span className="block text-xs font-semibold uppercase tracking-wide text-primary mb-1">
                            Bu depremin haberi
                          </span>
                          <span className="block font-semibold text-gray-900 dark:text-white">
                            {data.news?.title}
                          </span>
                        </span>
                        <i className="fas fa-arrow-right text-primary" aria-hidden="true"></i>
                      </Link>
                    )}

                    {district && data.region_slug && (
                      <Link
                        href={generateDistrictLink(data.region_slug, district.slug)}
                        prefetch={false}
                        className="flex items-center justify-between gap-4 p-4 mb-6 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary transition-colors"
                      >
                        <span className="font-semibold text-gray-900 dark:text-white">{district.name} son depremler</span>
                        <i className="fas fa-arrow-right text-primary" aria-hidden="true"></i>
                      </Link>
                    )}

                    {data.province && data.region_slug && (
                      <Link
                        href={generateProvinceLink(data.region_slug)}
                        className="flex items-center justify-between gap-4 p-4 mb-6 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary transition-colors"
                      >
                        <span className="font-semibold text-gray-900 dark:text-white">
                          {data.province} son depremler ve bölge özeti
                        </span>
                        <i className="fas fa-arrow-right text-primary" aria-hidden="true"></i>
                      </Link>
                    )}

                    <Link
                      href={generateDailyReportLink(dayjs(data.eventDate).format("YYYY-MM-DD"))}
                      className="flex items-center justify-between gap-4 p-4 mb-6 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary transition-colors"
                    >
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {dayjs(data.eventDate).format("D MMMM YYYY")} günü tüm depremler
                      </span>
                      <i className="fas fa-arrow-right text-primary" aria-hidden="true"></i>
                    </Link>

                    {/* Deprem Bilgileri */}
                    <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                      <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-5">
                        Deprem Bilgileri
                      </h3>
                      <EarthquakeDataTableMini earthquake={data} />
                    </div>

                    {/* Deprem bilgilerinin altında: reklam, bilginin önüne geçmesin. */}
                    <AdSlot placement="detail" className="mt-8" />
                  </div>

                  {/* Alt Kısım - Tags ve Share */}
                  <div className="px-6 md:px-8 py-5 md:py-6 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      {/* Tags */}
                      {data?.meta_keywords && (
                        <div className="flex-1">
                          <div className="flex flex-wrap gap-2">
                            {data.meta_keywords
                              .split(",")
                              .filter(Boolean)
                              .map((tag: string, i: number) => (
                                <Link
                                  key={i}
                                  href={generateSearchLink(tag.trim())}
                                  className="inline-flex items-center px-3 py-1.5 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-xs font-medium border border-gray-200 dark:border-gray-700 hover:bg-primary hover:text-white hover:border-primary transition-all duration-200"
                                >
                                  #{tag.trim()}
                                </Link>
                              ))}
                          </div>
                        </div>
                      )}

                      {/* Share Buttons (Mobile/Tablet) */}
                      <div className="min-[1400px]:hidden">
                        <ShareBottomSide canonical={pageUrl} title={title} />
                      </div>
                    </div>
                  </div>
                </article>
              </main>

              {/* Sağ Sidebar - Son Haberler */}
              <aside className="col-span-12 lg:col-span-4">
                <LastNewsRightBar />
              </aside>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
