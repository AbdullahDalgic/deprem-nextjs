import Link from "next/link";
import Breadcrumb from "@/components/theme/Breadcrumb";
import ReportBody, { mag, num, PeriodNav, when } from "./ReportBody";
import SeriesBars from "./SeriesBars";
import { PUBLISHER, SITE_URL } from "@/utils/constants";
import SeoData from "@/utils/helpers/seo";
import { absoluteUrl, generateMonthlyReportLink, generateYearlyReportLink, LOGO_URL } from "@/utils/helpers/urls";
import { IPeriodReport } from "@/utils/interfaces/reports";

const linkOf = (type: IPeriodReport["type"], period: string) =>
  type === "monthly" ? generateMonthlyReportLink(period) : generateYearlyReportLink(period);

/** "Aralık 2026" ya da "2026". */
const nameOf = (type: IPeriodReport["type"], period: string) =>
  type === "monthly" ? when(`${period}-01`, "MMMM YYYY") : period;

const summaryOf = (r: IPeriodReport) => {
  const until = r.complete ? "" : ` (${when(r.until, "D MMMM")} itibarıyla)`;
  const max = r.max ? ` En büyüğü ${mag(r.max.magnitude)}, ${r.max.location}, ${when(r.max.eventDate, "D MMMM YYYY")}.` : "";
  return `Türkiye ve çevresinde ${num(r.total)} deprem kaydedildi${until}; ${num(r.felt)} tanesi 3 ve üzeri, ${num(r.strong)} tanesi 4 ve üzeri büyüklükte.${max}`;
};

export const periodMetadata = (r: IPeriodReport) => {
  const name = nameOf(r.type, r.period);
  return SeoData({
    title: r.type === "monthly" ? `${name} Depremleri: Aylık Deprem Raporu` : `${name} Türkiye Deprem Raporu: Yılın Depremleri`,
    description: `${name}: ${summaryOf(r)}`,
    url: linkOf(r.type, r.period),
  });
};

/** Aylık ve yıllık rapor sayfası. */
export default function PeriodReport({ report: r }: { report: IPeriodReport }) {
  const monthly = r.type === "monthly";
  const name = nameOf(r.type, r.period);
  const title = monthly ? `${name} depremleri` : `${name} Türkiye deprem raporu`;
  const pageUrl = absoluteUrl(linkOf(r.type, r.period));
  const year = r.period.slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    "@id": pageUrl,
    url: pageUrl,
    name: title,
    description: `${name}: ${summaryOf(r)}`,
    inLanguage: "tr-TR",
    isAccessibleForFree: true,
    license: absoluteUrl("/sayfalar/kullanim-kosullari"),
    temporalCoverage: `${r.from}/${r.until}`,
    spatialCoverage: { "@type": "Place", name: "Türkiye" },
    creator: { "@type": "Organization", name: PUBLISHER, url: SITE_URL, logo: { "@type": "ImageObject", url: LOGO_URL } },
    isBasedOn: "http://www.koeri.boun.edu.tr/scripts/lst2.asp",
  };

  const items = r.series.map((s) => ({
    label: monthly ? String(Number(s.key.slice(8))) : when(`${s.key}-01`, "MMM"),
    title: monthly ? when(s.key, "D MMMM") : when(`${s.key}-01`, "MMMM"),
    count: s.count,
  }));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <Breadcrumb
          breadcrumbCategory={monthly ? `${year} deprem raporu` : "Depremler"}
          breadcrumbCategoryLink={monthly ? generateYearlyReportLink(year) : "/depremler"}
          breadcrumbPostTitle={title}
          breadcrumbPostUrl={pageUrl}
        />
      </div>

      <section className="py-6 md:py-8 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-6xl px-4">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">{title}</h1>
          <p className="text-gray-800 dark:text-gray-200 mb-3">{summaryOf(r)}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
            {r.data_since && `Kayıtlarımız ${when(r.data_since, "D MMMM YYYY")} tarihinde başlıyor; önceki günler bu rapora dahil değil. `}
            Sayılar Deprem Wiki&apos;nin Kandilli Rasathanesi&apos;nin canlı listesinden derlediği kayıtlardır. Bazı küçük depremler
            eksik olabilir; bilimsel çalışma için Kandilli&apos;nin kendi kataloğunu kullanın.
          </p>

          <PeriodNav
            prev={r.prev ? linkOf(r.type, r.prev) : null}
            next={r.next ? linkOf(r.type, r.next) : null}
            prevLabel={r.prev ? nameOf(r.type, r.prev) : ""}
            nextLabel={r.next ? nameOf(r.type, r.next) : ""}
            unit={monthly ? "ay" : "yıl"}
          />

          {!monthly && (
            <nav aria-label="Aylık raporlar" className="mb-6">
              <ul className="flex flex-wrap gap-2">
                {r.series.filter((s) => s.count > 0).map((s) => (
                  <li key={s.key}>
                    <Link
                      href={generateMonthlyReportLink(s.key)}
                      prefetch={false}
                      className="inline-block px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700 text-sm text-gray-700 dark:text-gray-300 hover:border-primary hover:text-primary"
                    >
                      {when(`${s.key}-01`, "MMMM")} <span className="text-gray-500 dark:text-gray-400">{num(s.count)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <ReportBody
            report={r}
            chartTitle={monthly ? "Günlere göre" : "Aylara göre"}
            chart={<SeriesBars items={items} />}
            listTitle={r.earthquakes.length >= 100 ? "En büyük 100 deprem" : "4 ve üzeri depremler"}
            emptyText="Bu dönemde 4 ve üzeri büyüklükte deprem kaydedilmedi."
          />

          <p className="mt-8 text-sm text-gray-600 dark:text-gray-400">
            Haberinizde kullanabilirsiniz; kaynak olarak bu sayfaya bağlantı vermeniz yeterli.
          </p>
        </div>
      </section>
    </>
  );
}
