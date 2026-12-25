"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import dayjs from "dayjs";
import { projectLonLat, TURKEY_VIEWBOX } from "@/utils/data/mapProjection";
import { generateEarthquakeLink } from "@/utils/helpers/urls";
import { IEarthquake } from "@/utils/interfaces/earthquakes";

interface IQuakeMap {
  earthquakes: IEarthquake[];
  /** Fay katmanı baştan açık mı? */
  faults?: boolean;
  caption: string;
}

const { width: W, height: H } = TURKEY_VIEWBOX;
const ZOOMS = [1, 2, 4, 7];

const FAULT_TYPES = [
  ["#2563eb", "Sağ yanal"],
  ["#7c3aed", "Sol yanal"],
  ["#0d9488", "Normal"],
  ["#b45309", "Ters"],
];

/** Nokta çapı ekran pikseli olarak: yakınlaştırınca büyümez. */
const dotSize = (m: number) => (m >= 4 ? 18 : m >= 3 ? 12 : m >= 2 ? 7 : 5);
const dotColor = (m: number) => (m >= 4 ? "#b91c1c" : m >= 3 ? "#ea580c" : "#f59e0b");

const button =
  "h-9 min-w-9 px-2 text-sm font-semibold rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 hover:border-primary disabled:opacity-40";

/**
 * Son depremler ve fay hatları haritası. İl sınırları ve faylar ayrı SVG dosyalarıdır (tembel yüklenir),
 * yalnızca noktalar HTML'dedir. Yakınlaştırınca harita kutunun içinde kaydırılır.
 */
export default function QuakeMap({ earthquakes, faults = false, caption }: IQuakeMap) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(0);
  const [showFaults, setShowFaults] = useState(faults);

  const changeZoom = (next: number) => {
    const box = boxRef.current;
    if (!box) return;
    const ratio = ZOOMS[next] / ZOOMS[zoom];
    const x = (box.scrollLeft + box.clientWidth / 2) * ratio - box.clientWidth / 2;
    const y = (box.scrollTop + box.clientHeight / 2) * ratio - box.clientHeight / 2;
    setZoom(next);
    requestAnimationFrame(() => box.scrollTo(x, y));
  };

  // Büyük depremler üstte çizilsin.
  const dots = earthquakes
    .map((q) => ({ q, m: Number(q.magnitude), ...projectLonLat(Number(q.lng), Number(q.lat)) }))
    .filter((d) => d.x > 0 && d.x < W && d.y > 0 && d.y < H)
    .sort((a, b) => a.m - b.m);

  return (
    <figure>
      <div
        ref={boxRef}
        className={`relative ${zoom ? "overflow-auto" : "overflow-hidden"} rounded-lg border border-gray-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-900`}
        style={{ aspectRatio: `${W} / ${H}` }}
        tabIndex={zoom ? 0 : undefined}
      >
        <div className="relative" style={{ width: `${ZOOMS[zoom] * 100}%`, aspectRatio: `${W} / ${H}` }}>
          {/* eslint-disable @next/next/no-img-element */}
          <img src="/maps/turkiye.svg" alt="" width={W} height={H} loading={faults ? "eager" : "lazy"} className="absolute inset-0 w-full h-full" />
          {showFaults && (
            <img src="/maps/faylar.svg" alt="" width={W} height={H} className="absolute inset-0 w-full h-full" />
          )}
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 w-full h-full" role="group" aria-label={caption}>
            {dots.map(({ q, m, x, y }) => (
              <Link key={q.eventId} href={generateEarthquakeLink(q)} prefetch={false} tabIndex={-1}>
                <title>{`${m.toFixed(1)} · ${q.location} · ${dayjs(q.eventDate).format("DD.MM.YYYY HH:mm")}`}</title>
                <path
                  d={`M${x.toFixed(1)},${y.toFixed(1)}h.01`}
                  stroke={dotColor(m)}
                  strokeOpacity={0.75}
                  strokeWidth={dotSize(m)}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </Link>
            ))}
          </svg>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" className={button} aria-label="Yakınlaştır" disabled={zoom === ZOOMS.length - 1} onClick={() => changeZoom(zoom + 1)}>
          +
        </button>
        <button type="button" className={button} aria-label="Uzaklaştır" disabled={zoom === 0} onClick={() => changeZoom(zoom - 1)}>
          −
        </button>
        <button type="button" className={button} aria-pressed={showFaults} onClick={() => setShowFaults(!showFaults)}>
          Fay hatları: {showFaults ? "açık" : "kapalı"}
        </button>
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-600 dark:text-gray-400">
          {[["3'ten küçük", 1], ["3,0–3,9", 3], ["4 ve üzeri", 4]].map(([label, m]) => (
            <span key={label} className="flex items-center gap-1.5">
              <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: dotColor(Number(m)) }} />
              {label}
            </span>
          ))}
          {showFaults &&
            FAULT_TYPES.map(([color, label]) => (
              <span key={label} className="flex items-center gap-1.5">
                <span className="inline-block w-4 h-0.5" style={{ background: color }} />
                {label}
              </span>
            ))}
        </span>
      </div>
      <figcaption className="mt-2 text-xs text-gray-500 dark:text-gray-400">
        {caption} Sınırlar: geoBoundaries.
        {showFaults && " Faylar: EFSM20 (Basili vd., 2022), CC BY 4.0; büyük fayların genelleştirilmiş izleridir."}
      </figcaption>
    </figure>
  );
}
