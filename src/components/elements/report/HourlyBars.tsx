interface IHourlyBars {
  hourly: number[];
  /** Bugün için: henüz gelmemiş saatler soluk gösterilir. */
  untilHour?: number | null;
}

/** Günün 24 saatine göre deprem sayısı; düz çubuklar, istemci JS'i yok. */
export default function HourlyBars({ hourly, untilHour = null }: IHourlyBars) {
  const peak = Math.max(1, ...hourly);

  return (
    <figure>
      <div className="flex items-end gap-[2px] h-28" aria-hidden="true">
        {hourly.map((count, hour) => {
          const future = untilHour !== null && hour > untilHour;
          return (
            <div
              key={hour}
              title={`${String(hour).padStart(2, "0")}:00 · ${count} deprem`}
              className={`flex-1 rounded-t ${future ? "bg-gray-200 dark:bg-gray-800" : "bg-primary/80"}`}
              style={{ height: `${future ? 2 : Math.max(count ? 6 : 2, (count / peak) * 100)}%`, opacity: count || future ? 1 : 0.3 }}
            />
          );
        })}
      </div>
      <div className="flex justify-between mt-1 text-xs text-gray-500 dark:text-gray-400" aria-hidden="true">
        <span>00</span>
        <span>06</span>
        <span>12</span>
        <span>18</span>
        <span>24</span>
      </div>
      <figcaption className="sr-only">
        {hourly.map((c, h) => `${h}:00 ${c} deprem`).join(", ")}
      </figcaption>
    </figure>
  );
}
