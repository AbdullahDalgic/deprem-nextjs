import { cache } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isoTr } from "@/utils/helpers/date";
import { fetchDetail } from "@/utils/api/fetchDetail";
import SeoData from "@/utils/helpers/seo";
import Breadcrumb from "@/components/theme/Breadcrumb";
import HourlyBars from "@/components/elements/report/HourlyBars";
import ReportBody, { mag, num, PeriodNav, when } from "@/components/elements/report/ReportBody";
import { PUBLISHER, SITE_URL } from "@/utils/constants";
import {
  absoluteUrl,
  generateDailyReportLink,
  generateWeeklyReportLink,
  LOGO_URL,
} from "@/utils/helpers/urls";
import { IDailyReport } from "@/utils/interfaces/reports";

interface IDailyPage {
  params: Promise<{ folder: string }>;
}

// /depremler/2026-12-22 ve /depremler/bugun. Deprem detayı /depremler/{tarih}/{id} bu klasörün altında.
const getReport = cache(async (folder: string) => {
  if (folder !== "bugun" && !/^\d{4}-\d{2}-\d{2}$/.test(folder)) return null;
  return fetchDetail<IDailyReport>(`/reports/daily/${folder}`, (data) => data?.type === "daily");
});

const title = (r: IDailyReport, isToday: boolean) =>
  isToday ? "Bugün deprem oldu mu? Bugünkü depremler" : `${when(r.date, "D MMMM YYYY")} depremleri`;

export async function generateMetadata({ params }: IDailyPage) {
  const { folder } = await params;
  const r = await getReport(folder);
  if (!r) return notFound();

  const isToday = folder === "bugun";
  const max = r.max ? ` En büyüğü ${mag(r.max.magnitude)}, ${r.max.location}.` : "";
  const range = r.complete ? "" : ` (saat ${when(r.until, "HH:mm")} itibarıyla)`;

  return SeoData({
    title: isToday ? title(r, true) : `${title(r, false)}: günlük deprem raporu`,
    description: `${when(r.date, "D MMMM YYYY")} Türkiye ve çevresinde ${num(r.total)} deprem${range}, ${num(r.felt)} tanesi 3 ve üzeri.${max} Kandilli Rasathanesi verisiyle saat saat liste.`,
    url: isToday ? "/depremler/bugun" : generateDailyReportLink(r.date),
  });
}

export default async function DailyReportPage({ params }: IDailyPage) {
  const { folder } = await params;
  const r = await getReport(folder);
  if (!r) return notFound();

  const isToday = folder === "bugun";
  const pageUrl = absoluteUrl(isToday ? "/depremler/bugun" : generateDailyReportLink(r.date));
  const dayText = when(r.date, "D MMMM YYYY dddd");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": pageUrl,
    url: pageUrl,
    name: title(r, isToday),
    description: `${dayText} tarihinde Türkiye ve çevresinde kaydedilen depremler.`,
    inLanguage: "tr-TR",
    dateModified: isoTr(r.earthquakes[0]?.eventDate) || r.until,
    temporalCoverage: `${r.from}/${r.until}`,
    isPartOf: { "@type": "WebSite", name: PUBLISHER, url: SITE_URL },
    publisher: { "@type": "Organization", name: PUBLISHER, url: SITE_URL, logo: { "@type": "ImageObject", url: LOGO_URL } },
  };

  const untilHour = r.complete ? null : Number(when(r.until, "H"));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <Breadcrumb
          breadcrumbCategory="Depremler"
          breadcrumbCategoryLink={`${SITE_URL}/depremler`}
          breadcrumbPostTitle={isToday ? "Bugünkü depremler" : `${when(r.date, "D MMMM YYYY")} depremleri`}
          breadcrumbPostUrl={pageUrl}
        />
      </div>

      <section className="py-6 md:py-8 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-6xl px-4">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {isToday ? `Bugünkü depremler · ${when(r.date, "D MMMM YYYY")}` : `${when(r.date, "D MMMM YYYY")} depremleri`}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {dayText} günü Türkiye ve çevresinde kaydedilen depremler
            {r.complete ? " (TSİ 00:00–24:00)" : `, saat ${when(r.until, "HH:mm")} itibarıyla; sayfa dakika dakika güncellenir`}
            . Kaynak: Kandilli Rasathanesi.
          </p>

          {r.total === 0 ? null : (
            <p className="text-gray-800 dark:text-gray-200 mb-6">
              {isToday ? "Bugün" : "Gün boyunca"} {num(r.total)} deprem kaydedildi
              {r.felt ? `; ${num(r.felt)} tanesi 3 ve üzeri büyüklükte` : ", hiçbiri 3 ve üzeri büyüklükte değil"}.{" "}
              {r.strong === 0 ? "4 ve üzeri büyüklükte deprem olmadı." : `4 ve üzeri büyüklükte ${num(r.strong)} deprem oldu.`}
            </p>
          )}

          <PeriodNav
            prev={r.prev ? generateDailyReportLink(r.prev) : null}
            next={r.next ? generateDailyReportLink(r.next) : null}
            prevLabel={r.prev ? when(r.prev, "D MMMM") : ""}
            nextLabel={r.next ? when(r.next, "D MMMM") : ""}
          />

          <ReportBody
            report={r}
            chartTitle="Saatlere göre"
            chart={<HourlyBars hourly={r.hourly} untilHour={untilHour} />}
            listTitle={r.earthquakes.length >= 1000 ? "Depremler (son 1.000)" : "Tüm depremler"}
            emptyText={isToday ? "Bugün henüz deprem kaydedilmedi." : "Bu gün kayıtlı deprem yok."}
          />

          <p className="mt-8 text-sm">
            <Link href={generateWeeklyReportLink(r.week)} className="font-semibold text-primary hover:underline">
              Bu haftanın özeti <i className="fas fa-arrow-right" aria-hidden="true"></i>
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
