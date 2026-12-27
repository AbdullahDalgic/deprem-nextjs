import AdSlot from "@/components/elements/ads/AdSlot";
import { cache } from "react";
import { PUBLISHER, SITE_URL } from "@/utils/constants";
import Link from "next/link";
import { fetchDetail } from "@/utils/api/fetchDetail";
import dayjs from "dayjs";
import { formatTr } from "@/utils/helpers/date";
import Zoom from "react-medium-image-zoom";
import SeoData from "@/utils/helpers/seo";
import ShareLeftSide from "@/components/elements/share/ShareLeftSide";
import ShareBottomSide from "@/components/elements/share/ShareBottomSide";
import LastNewsRightBar from "@/components/elements/news/LastNewsRightBar";
import EarthquakeDataTableMini from "@/components/elements/earthquake/EarthquakeDetailTableMini";
import Breadcrumb from "@/components/theme/Breadcrumb";
import { INews } from "@/utils/interfaces/news";
import { notFound, permanentRedirect } from "next/navigation";
import {
  absoluteUrl,
  generateEarthquakeLink,
  generateImageUrl,
  generateNewsLink,
  generateProvinceLink,
  generateSearchLink,
  LOGO_URL,
} from "@/utils/helpers/urls";
import Image from "next/image";
import { PiEyesFill } from "react-icons/pi";

interface INewsPage {
  params: Promise<{
    folder: string;
    slug: string;
  }>;
}

// generateMetadata ve sayfa aynı isteği paylaşır: API'ye tek istek, görüntüleme tek sayılır.
const getNews = cache(async (folder: string, slug: string) => {
  const date = dayjs(folder).format("YYYY-MM-DD");
  const fetchNews = (day: string) =>
    fetchDetail<INews>(`/news/${day}/${slug}`, (data) => !!data?.id);

  const news = await fetchNews(date);
  if (news || !dayjs(folder).isValid()) return news;

  // Linkler eskiden ziyaretçinin saat dilimiyle üretiliyordu; tarihi bir gün kaymış adresler
  // paylaşılmış olabilir. Haber komşu günde varsa doğru adrese yönlendir.
  for (const offset of [1, -1]) {
    const shifted = await fetchNews(dayjs(folder).add(offset, "day").format("YYYY-MM-DD"));
    if (shifted) permanentRedirect(generateNewsLink(shifted));
  }

  return null;
});

export const generateMetadata = async (props: INewsPage) => {
  const { folder, slug } = await props.params;
  const data = await getNews(folder, slug);

  if (!data) return notFound();

  return SeoData({
    title: data?.title,
    description: data?.meta_description,
    image: generateImageUrl(data?.image),
    url: generateNewsLink(data),
    preload: [generateImageUrl(data?.image)],
    author: PUBLISHER,
    type: "article",
  });
};

export default async function NewsDetail(props: INewsPage) {
  const { folder, slug } = await props.params;
  const data = await getNews(folder, slug);
  dayjs.locale("tr");

  if (!data) {
    return notFound();
  }

  const canonical = absoluteUrl(generateNewsLink(data));
  const metaImage = generateImageUrl(data.image);
  const earthquakeUrl = data.earthquake?.eventId ? generateEarthquakeLink(data.earthquake) : null;
  // Sürmekte olan dizi haberi tek bir canlı URL'dir: LiveBlogPosting ("CANLI" rozetine aday). Dizi kapanınca NewsArticle.
  const swarm = data.swarm;
  const isLive = !!swarm && !swarm.closed_at;
  const swarmProvinceUrl =
    swarm?.region_slug && swarm.is_province ? generateProvinceLink(swarm.region_slug) : null;
  const eventProvince = data.earthquake?.province && data.earthquake?.region_slug ? data.earthquake : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": isLive ? "LiveBlogPosting" : "NewsArticle",
    headline: data?.title || "",
    name: data?.title || "",
    description: data?.meta_description || "",
    datePublished: data?.created_at || "",
    dateModified: data?.updated_at || data?.created_at || "",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonical,
    },
    image: [metaImage],
    author: {
      "@type": "Organization",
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
    articleBody: data?.content?.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim() || "",
    articleSection: "Haberler",
    keywords: data?.meta_keywords || "",
    url: canonical,
    ...(isLive && swarm
      ? {
          coverageStartTime: swarm.started_at,
          liveBlogUpdate: [
            {
              "@type": "BlogPosting",
              headline: `${swarm.count} deprem, en büyüğü ${Number(swarm.max_magnitude).toFixed(1)}`,
              datePublished: swarm.last_event_at || data?.updated_at || "",
              url: canonical,
            },
          ],
        }
      : {}),
  };

  const tags = data.meta_keywords?.split(",").filter(Boolean) || [];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <Breadcrumb
          breadcrumbCategory={"Haberler"}
          breadcrumbCategoryLink={`${SITE_URL}/haberler`}
          breadcrumbPostUrl={canonical}
          breadcrumbPostTitle={data.title}
        />
      </div>

      <section className="py-6 md:py-8 bg-white dark:bg-gray-950">
        <div className="relative">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="relative grid grid-cols-12 gap-6 lg:gap-8">
              {/* Sol Sidebar - Paylaş düğmeleri: içeriğin soluna bağlı; yanda yer yoksa alttaki düğmeler görünür */}
              <div className="hidden min-[1400px]:block absolute top-0 right-full mr-4">
                <div className="sticky top-24">
                  <ShareLeftSide canonical={canonical} title={data.title} />
                </div>
              </div>

              {/* Ana İçerik */}
              <main className="col-span-12 lg:col-span-8">
                <article className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                  {/* Başlık ve Meta Bilgiler */}
                  <div className="px-6 md:px-8 pt-6 md:pt-8 pb-5 md:pb-6 border-b border-gray-200 dark:border-gray-700">
                    <h1 className="text-2xl md:text-1xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-4 leading-snug">
                      {data.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <span className="font-semibold text-gray-900 dark:text-white">
                          Yayınlayan:
                        </span>
                        <span className="font-medium">{PUBLISHER}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <i className="far fa-calendar-alt text-primary"></i>
                        <time dateTime={data.created_at} className="font-medium">
                          {formatTr(data.created_at, "DD MMMM YYYY")}
                        </time>
                        <span className="text-gray-400 dark:text-gray-600">•</span>
                        <time dateTime={data.created_at} className="font-medium">
                          {formatTr(data.created_at, "HH:mm")}
                        </time>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <PiEyesFill className="text-lg text-primary" />
                        <span className="font-medium">{data.views} Okuma</span>
                      </div>
                    </div>
                  </div>

                  {/* Görsel */}
                  <div className="relative w-full bg-gray-100 dark:bg-gray-700 overflow-hidden cursor-zoom-in">
                    <div className="max-h-96 md:max-h-[400px] lg:max-h-[450px] overflow-hidden">
                      <Zoom>
                        {/* <Image
                          src={generateImageUrl(data?.image_map)}
                          alt={data.title}
                          width={1200}
                          height={600}
                          className="w-full h-auto object-cover"
                          priority
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 800px"
                        /> */}
                        <img
                          src={generateImageUrl(data?.image_map)}
                          alt={data.title}
                          width={1200}
                          height={600}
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

                  {/* İçerik */}
                  <div className="px-6 md:px-8 py-6 md:py-8">
                    <div
                      className="prose prose-base dark:prose-invert max-w-none
                      prose-headings:text-gray-900 dark:prose-headings:text-white prose-headings:font-bold
                      prose-p:text-gray-700 dark:prose-p:text-gray-300 prose-p:leading-relaxed
                      prose-a:text-primary dark:prose-a:text-primary-400 prose-a:font-medium
                      prose-a:no-underline hover:prose-a:underline
                      prose-strong:text-gray-900 dark:prose-strong:text-white prose-strong:font-bold
                      prose-img:rounded-lg prose-img:shadow-md prose-img:my-6
                      prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:bg-gray-50 dark:prose-blockquote:bg-gray-800 prose-blockquote:py-3 prose-blockquote:px-5 prose-blockquote:rounded-r-lg
                      prose-ul:text-gray-700 dark:prose-ul:text-gray-300 prose-ul:my-4
                      prose-ol:text-gray-700 dark:prose-ol:text-gray-300 prose-ol:my-4
                      prose-li:my-1"
                      dangerouslySetInnerHTML={{
                        __html: data.content,
                      }}
                    />

                    {/* Deprem Bilgileri */}
                    {data?.earthquake && (
                      <div className="mt-10 pt-8 border-t border-gray-200 dark:border-gray-700">
                        <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-5">
                          Deprem Bilgileri
                        </h3>
                        <EarthquakeDataTableMini earthquake={data?.earthquake} />
                        {earthquakeUrl && (
                          <Link
                            href={earthquakeUrl}
                            className="inline-flex items-center gap-2 mt-4 text-sm font-medium text-primary hover:underline"
                          >
                            Deprem sayfası ve teknik ayrıntılar
                            <i className="fas fa-arrow-right" aria-hidden="true"></i>
                          </Link>
                        )}
                        {eventProvince && (
                          <Link
                            href={generateProvinceLink(eventProvince.region_slug as string)}
                            className="flex items-center gap-2 mt-2 text-sm font-medium text-primary hover:underline"
                          >
                            {eventProvince.province} son depremler
                            <i className="fas fa-arrow-right" aria-hidden="true"></i>
                          </Link>
                        )}
                      </div>
                    )}

                    <AdSlot placement="detail" className="mt-8" />

                    {swarmProvinceUrl && (
                      <Link
                        href={swarmProvinceUrl}
                        className="inline-flex items-center gap-2 mt-8 text-sm font-medium text-primary hover:underline"
                      >
                        Bölgedeki tüm depremler ve günlük sayılar
                        <i className="fas fa-arrow-right" aria-hidden="true"></i>
                      </Link>
                    )}
                  </div>

                  {/* Alt Kısım - Tags ve Share */}
                  <div className="px-6 md:px-8 py-5 md:py-6 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      {/* Tags */}
                      {tags.length > 0 && (
                        <div className="flex-1">
                          <div className="flex flex-wrap gap-2">
                            {tags.map((tag: string, i: number) => (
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
                        <ShareBottomSide canonical={canonical} title={data.title} />
                      </div>
                    </div>
                  </div>
                </article>
              </main>

              {/* Sağ Sidebar - Son Haberler */}
              <aside className="col-span-12 lg:col-span-4">
                <LastNewsRightBar excludeId={data.id} />
              </aside>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
