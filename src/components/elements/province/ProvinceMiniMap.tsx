import { TURKEY_PROVINCES, projectLonLat } from "@/utils/data/turkeyProvinces";
import { IEarthquake } from "@/utils/interfaces/earthquakes";

interface IProvinceMiniMap {
  slug: string;
  name: string;
  earthquakes: IEarthquake[];
}

type Box = { x0: number; y0: number; x1: number; y1: number };

const bboxOf = (d: string): Box => {
  const n = d.match(/-?\d+(\.\d+)?/g)!.map(Number);
  const b = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  for (let i = 0; i + 1 < n.length; i += 2) {
    b.x0 = Math.min(b.x0, n[i]);
    b.x1 = Math.max(b.x1, n[i]);
    b.y0 = Math.min(b.y0, n[i + 1]);
    b.y1 = Math.max(b.y1, n[i + 1]);
  }
  return b;
};

const BOXES = new Map(TURKEY_PROVINCES.map((p) => [p.slug, bboxOf(p.d)]));
const ASPECT = 4 / 3;

/**
 * İlin şekli, çevresindeki iller (gri) ve son depremlerin merkezleri (büyüklüğe göre nokta).
 * Sunucuda çizilir; yalnızca görünen alana giren iller HTML'e eklenir.
 */
export default function ProvinceMiniMap({
  slug,
  name,
  earthquakes,
}: IProvinceMiniMap) {
  const shape = TURKEY_PROVINCES.find((p) => p.slug === slug);
  const box = BOXES.get(slug);
  if (!shape || !box) return null;

  // İl kutusu + %35 pay, sonra 4:3'e genişlet.
  let w = (box.x1 - box.x0) * 1.35;
  let h = (box.y1 - box.y0) * 1.35;
  if (w / h > ASPECT) h = w / ASPECT;
  else w = h * ASPECT;
  const cx = (box.x0 + box.x1) / 2;
  const cy = (box.y0 + box.y1) / 2;
  const view = {
    x0: cx - w / 2,
    y0: cy - h / 2,
    x1: cx + w / 2,
    y1: cy + h / 2,
  };

  const neighbours = TURKEY_PROVINCES.filter((p) => {
    if (p.slug === slug) return false;
    const b = BOXES.get(p.slug)!;
    return b.x1 > view.x0 && b.x0 < view.x1 && b.y1 > view.y0 && b.y0 < view.y1;
  });

  const unit = w / 300; // 300 px genişlikte 1 px
  const dots = earthquakes
    .filter(
      (q) => Number.isFinite(Number(q.lat)) && Number.isFinite(Number(q.lng)),
    )
    .map((q) => ({ q, ...projectLonLat(Number(q.lng), Number(q.lat)) }))
    // Eski en altta, en yeni en üstte çizilsin.
    .reverse();
  const latest = dots[dots.length - 1];

  return (
    <figure className="rounded-lg border border-gray-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-950 overflow-hidden">
      <svg
        viewBox={`${view.x0} ${view.y0} ${w} ${h}`}
        className="block w-full h-auto"
        role="img"
        aria-label={`${name} haritası ve son ${dots.length} depremin merkezi`}
      >
        <g
          className="fill-gray-100 dark:fill-gray-800 stroke-slate-300 dark:stroke-gray-600"
          strokeWidth={0.8}
        >
          {neighbours.map((p) => (
            <path key={p.slug} d={p.d} vectorEffect="non-scaling-stroke" />
          ))}
        </g>
        <path
          d={shape.d}
          className="fill-red-50 dark:fill-red-950/60 stroke-red-600"
          strokeWidth={1.6}
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
        />
        <g
          textAnchor="middle"
          className="fill-gray-400 dark:fill-gray-500"
          fontSize={unit * 10}
        >
          {neighbours.map((p) =>
            p.x > view.x0 + unit * 20 &&
            p.x < view.x1 - unit * 20 &&
            p.y > view.y0 + unit * 12 &&
            p.y < view.y1 - unit * 6 ? (
              <text key={p.slug} x={p.x} y={p.y}>
                {p.name}
              </text>
            ) : null,
          )}
        </g>
        <g>
          {dots.map(({ q, x, y }) => (
            <circle
              key={q.eventId}
              cx={x}
              cy={y}
              r={unit * (1.5 + Math.max(0, Number(q.magnitude) - 1) * 1.6)}
              className="fill-red-600/45 stroke-red-700/60"
              strokeWidth={0.5}
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {latest && (
            <circle
              cx={latest.x}
              cy={latest.y}
              r={
                unit * (2.5 + Math.max(0, Number(latest.q.magnitude) - 1) * 1.6)
              }
              className="fill-red-600 stroke-white"
              strokeWidth={2}
              vectorEffect="non-scaling-stroke"
            />
          )}
        </g>
      </svg>
      <figcaption className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-xs text-gray-600 dark:text-gray-400 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
        <span className="flex items-center gap-1.5">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-red-600 ring-2 ring-white dark:ring-gray-900" />
          Son deprem
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-red-600/45 ml-2" />
          Son {dots.length} deprem (büyüklüğe göre)
        </span>
        <span>Sınırlar: geoBoundaries</span>
      </figcaption>
    </figure>
  );
}
