import { cache } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import API from "@/utils/api/apiConfig";
import SeoData from "@/utils/helpers/seo";
import Breadcrumb from "@/components/theme/Breadcrumb";
import DailyBars from "@/components/elements/province/DailyBars";
import ReportBody, { mag, num, PeriodNav, when } from "@/components/elements/report/ReportBody";
import { PUBLISHER, SITE_URL } from "@/utils/constants";
import {
  absoluteUrl,
  generateDailyReportLink,
  generateWeeklyReportLink,
  LOGO_URL,
} from "@/utils/helpers/urls";
import { IWeeklyReport } from "@/utils/interfaces/reports";
import Link from "next/link";

interface IWeeklyPage {
  params: Promise<{ week: string }>;
}

const getReport = cache(async (week: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(week)) return null;
  const { data } = await API.get(`/reports/weekly/${week}`);
  return (data?.type === "weekly" ? data : null) as IWeeklyReport | null;
});

const range = (r: IWeeklyReport) =>
  r.week.slice(0, 7) === r.week_end.slice(0, 7)
    ? `${when(r.week, "D")}–${when(r.week_end, "D MMMM YYYY")}`
    : `${when(r.week, "D MMMM")} – ${when(r.week_end, "D MMMM YYYY")}`;

export async function generateMetadata({ params }: IWeeklyPage) {
  const { week } = await params;
  const r = await getReport(week);
  if (!r) return notFound();

  const max = r.max ? ` En büyüğü ${mag(r.max.magnitude)}, ${r.max.location}.` : "";
  return SeoData({
    title: `${range(r)} haftalık deprem raporu`,
    description: `${range(r)} haftasında Türkiye ve çevresinde ${num(r.total)} deprem, ${num(r.felt)} tanesi 3 ve üzeri.${max} Kandilli Rasathanesi verisiyle gün gün özet.`,
    url: generateWeeklyReportLink(r.week),
  });
}

export default async function WeeklyReportPage({ params }: IWeeklyPage) {
  const { week } = await params;
  const r = await getReport(week);
  if (!r) return notFound();
  // Haftanın herhangi bir günü verilirse pazartesiye yönlendir (tek adres).
  if (r.week !== week) permanentRedirect(generateWeeklyReportLink(r.week));

  const pageUrl = absoluteUrl(generateWeeklyReportLink(r.week));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": pageUrl,
    url: pageUrl,
    name: `${range(r)} haftalık deprem raporu`,
    inLanguage: "tr-TR",
    temporalCoverage: `${r.from}/${r.until}`,
    isPartOf: { "@type": "WebSite", name: PUBLISHER, url: SITE_URL },
    publisher: { "@type": "Organization", name: PUBLISHER, url: SITE_URL, logo: { "@type": "ImageObject", url: LOGO_URL } },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <Breadcrumb
          breadcrumbCategory="Depremler"
          breadcrumbCategoryLink={`${SITE_URL}/depremler`}
          breadcrumbPostTitle={`${range(r)} haftası`}
          breadcrumbPostUrl={pageUrl}
        />
      </div>

      <section className="py-6 md:py-8 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-6xl px-4">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Haftalık deprem raporu · {range(r)}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Pazartesi–pazar Türkiye ve çevresinde kaydedilen depremler
            {r.complete ? "" : `, ${when(r.until, "dddd HH:mm")} itibarıyla`}. Kaynak: Kandilli Rasathanesi.
          </p>

          <PeriodNav
            prev={r.prev ? generateWeeklyReportLink(r.prev) : null}
            next={r.next ? generateWeeklyReportLink(r.next) : null}
            prevLabel="Önceki hafta"
            nextLabel="Sonraki hafta"
          />

          <ReportBody
            report={r}
            chartTitle="Günlere göre"
            chart={
              <>
                <DailyBars days={r.days} />
                <ul className="mt-4 grid grid-cols-2 gap-1 text-sm">
                  {r.days.map((d) => (
                    <li key={d.date}>
                      <Link href={generateDailyReportLink(d.date)} className="text-primary hover:underline">
                        {when(d.date, "D MMMM ddd")}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            }
            listTitle="3 ve üzeri büyüklükteki depremler"
            emptyText="Bu hafta 3 ve üzeri büyüklükte deprem olmadı."
          />
        </div>
      </section>
    </>
  );
}
