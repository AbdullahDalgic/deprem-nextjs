import dayjs from "dayjs";
import "dayjs/locale/tr";

interface IDailyBars {
  days: { date: string; count: number; max: number | null }[];
}

/** Son 7 günün günlük deprem sayısı; düz çubuklar, istemci JS'i yok. */
export default function DailyBars({ days }: IDailyBars) {
  const peak = Math.max(1, ...days.map((d) => d.count));

  return (
    <figure>
      <div className="flex items-end gap-2 h-32" aria-hidden="true">
        {days.map((d) => (
          <div key={d.date} className="flex-1 flex flex-col items-center justify-end h-full">
            <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">{d.count}</span>
            <div
              className="w-full rounded-t bg-primary/80"
              style={{ height: `${Math.max(d.count ? 6 : 2, (d.count / peak) * 100)}%`, opacity: d.count ? 1 : 0.3 }}
            />
          </div>
        ))}
      </div>
      <div className="flex gap-2 mt-2" aria-hidden="true">
        {days.map((d) => (
          <span key={d.date} className="flex-1 text-center text-xs text-gray-500 dark:text-gray-400">
            {dayjs(d.date).locale("tr").format("ddd D")}
          </span>
        ))}
      </div>
      <figcaption className="sr-only">
        {days.map((d) => `${dayjs(d.date).locale("tr").format("D MMMM")}: ${d.count} deprem`).join(", ")}
      </figcaption>
    </figure>
  );
}
