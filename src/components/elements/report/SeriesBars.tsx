interface ISeriesBars {
  items: { label: string; title: string; count: number }[];
}

/** Aylık raporda günler, yıllıkta aylar; düz çubuklar, istemci JS'i yok. */
export default function SeriesBars({ items }: ISeriesBars) {
  const peak = Math.max(1, ...items.map((i) => i.count));
  // Etiketler sığsın: 12 dilime kadar hepsi, fazlasında her beşte bir.
  const step = items.length > 12 ? 5 : 1;

  return (
    <figure>
      <div className="flex items-end gap-[2px] h-32" aria-hidden="true">
        {items.map((i) => (
          <div
            key={i.title}
            title={`${i.title}: ${i.count} deprem`}
            className="flex-1 rounded-t bg-primary/80"
            style={{ height: `${Math.max(i.count ? 4 : 2, (i.count / peak) * 100)}%`, opacity: i.count ? 1 : 0.3 }}
          />
        ))}
      </div>
      <div className="flex gap-[2px] mt-1" aria-hidden="true">
        {items.map((i, n) => (
          <span key={i.title} className="flex-1 w-0 text-center text-[10px] text-gray-500 dark:text-gray-400 whitespace-nowrap">
            {n % step === 0 ? i.label : ""}
          </span>
        ))}
      </div>
      <figcaption className="sr-only">{items.map((i) => `${i.title}: ${i.count} deprem`).join(", ")}</figcaption>
    </figure>
  );
}
