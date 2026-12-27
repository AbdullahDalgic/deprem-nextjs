import Link from "next/link";
import dayjs from "dayjs";
import "dayjs/locale/tr";
import { RiArrowLeftLine, RiArrowRightLine } from "react-icons/ri";
import EarthquakeTable from "@/components/elements/EarthquakeTable";
import LinkRows from "@/components/elements/nav/LinkRows";
import { PAGES } from "@/components/elements/nav/pages";
import StickyAside from "@/components/elements/province/StickyAside";
import {
  generateEarthquakeLink,
  generateNewsLink,
  generateProvinceLink,
} from "@/utils/helpers/urls";
import { IEarthquake } from "@/utils/interfaces/earthquakes";
import { INews } from "@/utils/interfaces/news";
import { IDailyReport, IPeriodReport, IWeeklyReport } from "@/utils/interfaces/reports";

export const mag = (value?: number | string | null) =>
  Number(value ?? 0).toFixed(1).replace(".", ",");
export const when = (date?: string | null, format = "D MMMM YYYY HH:mm") =>
  date ? dayjs(date).locale("tr").format(format) : "";
export const num = (n: number) => n.toLocaleString("tr-TR");
/** Pazartesisi verilen haftanın kısa adı: "14 – 20 Aralık", "28 Aralık – 3 Ocak". */
export const weekName = (monday: string) => {
  const sunday = dayjs(monday).add(6, "day").format("YYYY-MM-DD");
  const sameMonth = monday.slice(0, 7) === sunday.slice(0, 7);
  return `${when(monday, sameMonth ? "D" : "D MMMM")} – ${when(sunday, "D MMMM")}`;
};

const box = "rounded-lg border border-gray-200 dark:border-gray-700 p-4 md:p-5";

interface IReportBody {
  report: IDailyReport | IWeeklyReport | IPeriodReport;
  /** Grafik kutusu (saatlik ya da günlük çubuklar). */
  chartTitle: string;
  chart: React.ReactNode;
  listTitle: string;
  emptyText: string;
}

/** Günlük, haftalık, aylık ve yıllık özetin ortak gövdesi: sayılar, liste ve yan sütun. */
export default function ReportBody({ report, chartTitle, chart, listTitle, emptyText }: IReportBody) {
  const baselineLabel =
    report.type === "weekly"
      ? "12 haftalık ortalama"
      : report.complete
        ? "30 günlük ortalama"
        : "30 günün aynı saatlerinde ort.";

  const stats = [
    { label: "Toplam deprem", value: num(report.total) },
    { label: "3 ve üzeri", value: num(report.felt) },
    { label: "4 ve üzeri", value: num(report.strong) },
    report.baseline === undefined
      ? { label: "5 ve üzeri", value: num(report.magnitudes[4]?.count ?? 0) }
      : { label: baselineLabel, value: num(Math.round(report.baseline)) },
  ];

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg border border-gray-200 dark:border-gray-700 p-4 bg-white dark:bg-gray-900">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{s.value}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{s.label}</div>
          </div>
        ))}
      </div>

      {report.max && (
        <Link
          href={generateEarthquakeLink(report.max as unknown as IEarthquake)}
          className="flex flex-wrap items-center justify-between gap-4 p-4 md:p-5 mb-6 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 hover:border-primary transition-colors"
        >
          <span>
            <span className="block text-xs font-semibold uppercase tracking-wide text-primary mb-1">En büyük deprem</span>
            <span className="block font-semibold text-gray-900 dark:text-white">
              {report.max.location} · {when(report.max.eventDate, report.type === "daily" ? "HH:mm" : "D MMMM HH:mm")}
            </span>
            <span className="block text-sm text-gray-600 dark:text-gray-400">
              Derinlik {Number(report.max.depth).toFixed(1)} km
            </span>
          </span>
          <span className="text-3xl font-bold text-gray-900 dark:text-white">{mag(report.max.magnitude)}</span>
        </Link>
      )}

      {!!report.swarms?.length && (
        <div className="mb-6 rounded-lg border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 p-4">
          <p className="text-sm font-semibold text-red-800 dark:text-red-300 mb-2">Bu dönemde takip edilen deprem hareketliliği</p>
          <ul className="space-y-1">
            {report.swarms.map((s) => (
              <li key={s.news.id}>
                <Link href={generateNewsLink(s.news as INews)} className="text-sm text-gray-800 dark:text-gray-200 hover:text-primary">
                  {s.news.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-12 gap-6 lg:gap-8">
        <main className="col-span-12 lg:col-span-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{listTitle}</h2>
          {report.earthquakes.length ? (
            <EarthquakeTable earthquakes={report.earthquakes as unknown as IEarthquake[]} pagination={true} />
          ) : (
            <p className="text-gray-600 dark:text-gray-400">{emptyText}</p>
          )}
        </main>

        <StickyAside className="col-span-12 lg:col-span-4 space-y-6">
          <div className={box}>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{chartTitle}</h2>
            {chart}
          </div>

          <div className={box}>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Büyüklüğe göre</h2>
            <ul className="space-y-1 text-sm">
              {report.magnitudes.map((m) => (
                <li key={m.label} className="flex justify-between text-gray-700 dark:text-gray-300">
                  <span>{m.label}</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{num(m.count)}</span>
                </li>
              ))}
            </ul>
          </div>

          {report.provinces.length > 0 && (
            <div className={box}>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">En çok deprem olan iller</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                {report.province_count} ilde deprem kaydedildi
                {report.outside_provinces > 0 && `; ${num(report.outside_provinces)} deprem denizde ya da sınır dışında`}
              </p>
              <ol className="space-y-1 text-sm">
                {report.provinces.map((p) => (
                  <li key={p.slug}>
                    <Link href={generateProvinceLink(p.slug)} className="flex justify-between hover:text-primary text-gray-700 dark:text-gray-300">
                      <span>{p.name}</span>
                      <span>
                        <span className="font-semibold text-gray-900 dark:text-white">{num(p.count)}</span>
                        <span className="text-xs text-gray-500"> · M{mag(p.max)}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {report.largest.length > 1 && (
            <div className={box}>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">En büyük depremler</h2>
              <ol className="space-y-2">
                {report.largest.slice(0, 5).map((q) => (
                  <li key={q.eventId}>
                    <Link href={generateEarthquakeLink(q as unknown as IEarthquake)} className="flex items-center gap-3 text-sm hover:text-primary">
                      <span className="font-bold w-10 text-gray-900 dark:text-white">{mag(q.magnitude)}</span>
                      <span className="flex-1 text-gray-700 dark:text-gray-300">
                        {q.location}
                        <span className="block text-xs text-gray-500">
                          {when(q.eventDate, report.type === "daily" ? "HH:mm" : "D MMMM HH:mm")}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <LinkRows items={[PAGES.provinces]} />
        </StickyAside>
      </div>
    </>
  );
}

interface IPeriodNav {
  prev?: string | null;
  next?: string | null;
  prevLabel: string;
  nextLabel: string;
  /** Dönemin adı: "Önceki gün", "Sonraki ay". */
  unit: "gün" | "hafta" | "ay" | "yıl";
  /** Üst dönem (günün haftası); telefonda sonraki dönem yoksa onun yerine geçer. */
  parent?: { href: string; title: string; label: string };
}

const periodCard =
  "flex h-full min-h-12 flex-col justify-center rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 md:px-4 hover:border-primary dark:hover:border-primary-400 transition-colors";
const periodSmall = "flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400";
const periodName = "font-semibold leading-snug text-gray-900 dark:text-white";

/** Önceki/sonraki dönem düğmeleri. */
export function PeriodNav({ prev, next, prevLabel, nextLabel, unit, parent }: IPeriodNav) {
  if (!prev && !next && !parent) return null;
  const arrow = "text-base text-primary dark:text-primary-400";

  return (
    <nav aria-label="Dönemler arasında gezin" className="mb-6">
      <ul className={`grid grid-cols-2 gap-3 ${parent && next ? "sm:grid-cols-3" : ""}`}>
        {prev && (
          <li>
            <Link href={prev} className={periodCard}>
              <span className={periodSmall}>
                <RiArrowLeftLine className={arrow} aria-hidden="true" /> Önceki {unit}
              </span>
              <span className={periodName}>{prevLabel}</span>
            </Link>
          </li>
        )}
        {parent && (
          <li className={next ? "order-last col-span-2 sm:order-none sm:col-span-1" : ""}>
            <Link href={parent.href} className={`${periodCard} items-center text-center`}>
              <span className={periodSmall}>{parent.title}</span>
              <span className={periodName}>{parent.label}</span>
            </Link>
          </li>
        )}
        {next && (
          <li className={prev || parent ? "" : "col-start-2"}>
            <Link href={next} className={`${periodCard} items-end text-right`}>
              <span className={periodSmall}>
                Sonraki {unit} <RiArrowRightLine className={arrow} aria-hidden="true" />
              </span>
              <span className={periodName}>{nextLabel}</span>
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
