"use client";

import { MouseEvent, PointerEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import dayjs from "dayjs";
import { projectLonLat, TURKEY_VIEWBOX } from "@/utils/data/mapProjection";
import { PROVINCE_LABELS } from "@/utils/data/provinceLabels";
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

/** İl adının ekrandaki punto boyu; ad ancak iline sığıyorsa yazılır, yakınlaştıkça küçük iller de görünür. */
const LABEL_PX = 10;
const labelFits = (name: string, width: number, scale: number) =>
  width * scale >= name.length * LABEL_PX * 0.55;

/** İmlecin/parmağın noktayı yakalayacağı, noktanın kenarına uzaklık (ekran pikseli). */
const HIT_PX = { mouse: 8, touch: 20 };
const TIP_WIDTH = 224;

interface ITip {
  quake: IEarthquake;
  left: number;
  top: number;
  below: boolean;
  touch: boolean;
}

const button =
  "h-9 min-w-9 px-2 text-sm font-semibold rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 hover:border-primary disabled:opacity-40";

/**
 * Son depremler ve fay hatları haritası. İl sınırları ve faylar ayrı SVG dosyalarıdır (tembel yüklenir),
 * yalnızca noktalar ve il adları HTML'dedir. Yakınlaştırınca harita kutunun içinde kaydırılır.
 * Noktanın bilgisi fareyle üzerine gelince, dokunmatik ekranda dokununca açılır.
 */
export default function QuakeMap({ earthquakes, faults = false, caption }: IQuakeMap) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(0);
  const [showFaults, setShowFaults] = useState(faults);
  const [boxWidth, setBoxWidth] = useState(0);
  const [tip, setTip] = useState<ITip | null>(null);
  const pointerType = useRef("mouse");
  const router = useRouter();

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new ResizeObserver(() => {
      setBoxWidth(box.clientWidth);
      setTip(null);
    });
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  // Haritanın bir birimi ekranda kaç piksel?
  const scale = (boxWidth * ZOOMS[zoom]) / W;

  const changeZoom = (next: number) => {
    const box = boxRef.current;
    if (!box) return;
    const ratio = ZOOMS[next] / ZOOMS[zoom];
    const x = (box.scrollLeft + box.clientWidth / 2) * ratio - box.clientWidth / 2;
    const y = (box.scrollTop + box.clientHeight / 2) * ratio - box.clientHeight / 2;
    setTip(null);
    setZoom(next);
    requestAnimationFrame(() => box.scrollTo(x, y));
  };

  // Büyük depremler üstte çizilsin.
  const dots = earthquakes
    .map((q) => ({ q, m: Number(q.magnitude), ...projectLonLat(Number(q.lng), Number(q.lat)) }))
    .filter((d) => d.x > 0 && d.x < W && d.y > 0 && d.y < H)
    .sort((a, b) => a.m - b.m);

  // Üst üste binen noktalarda da doğru depremi bulmak için imlece en yakın nokta seçilir.
  const findTip = (e: MouseEvent<SVGSVGElement>, touch: boolean): ITip | null => {
    const box = boxRef.current;
    if (!box || !scale) return null;
    const map = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - map.left;
    const py = e.clientY - map.top;
    let nearest: (typeof dots)[number] | null = null;
    let min = touch ? HIT_PX.touch : HIT_PX.mouse;
    for (const dot of dots) {
      // Noktanın kenarına uzaklık; imleç birden çok noktanın üstündeyse en büyük deprem (sonra gelen) seçilir.
      const distance = Math.max(0, Math.hypot(dot.x * scale - px, dot.y * scale - py) - dotSize(dot.m) / 2);
      if (distance <= min) {
        min = distance;
        nearest = dot;
      }
    }
    if (!nearest) return null;

    const frame = box.getBoundingClientRect();
    const x = nearest.x * scale + map.left - frame.left;
    const y = nearest.y * scale + map.top - frame.top;
    const below = y < 120;
    return {
      quake: nearest.q,
      left: Math.max(0, Math.min(x - TIP_WIDTH / 2, frame.width - TIP_WIDTH)),
      top: below ? y + 14 : y - 14,
      below,
      touch,
    };
  };

  const onPointerMove = (e: PointerEvent<SVGSVGElement>) => {
    if (e.pointerType === "touch") return;
    const next = findTip(e, false);
    if (next?.quake.eventId !== tip?.quake.eventId) setTip(next);
  };

  const onClick = (e: MouseEvent<SVGSVGElement>) => {
    const touch = pointerType.current === "touch";
    const next = findTip(e, touch);
    if (touch) {
      // Dokunuş önce bilgiyi açar; deprem sayfasına kutudaki bağlantıyla gidilir.
      e.preventDefault();
      setTip(next);
    } else if (next && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      e.preventDefault();
      router.push(generateEarthquakeLink(next.quake));
    }
  };

  return (
    <figure>
      <div className="relative">
        <div
          ref={boxRef}
          onScroll={() => setTip(null)}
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
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className={`absolute inset-0 w-full h-full ${tip ? "cursor-pointer" : ""}`}
              role="group"
              aria-label={caption}
              onPointerDown={(e) => (pointerType.current = e.pointerType)}
              onPointerMove={onPointerMove}
              onPointerLeave={(e) => e.pointerType !== "touch" && setTip(null)}
              onClickCapture={onClick}
            >
              {scale > 0 && (
                <g
                  aria-hidden="true"
                  className="fill-slate-600 dark:fill-slate-300 pointer-events-none select-none"
                  fontSize={LABEL_PX / scale}
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  {PROVINCE_LABELS.filter(([name, , , width]) => labelFits(name, width, scale)).map(([name, x, y]) => (
                    <text key={name} x={x} y={y}>
                      {name}
                    </text>
                  ))}
                </g>
              )}
              {dots.map(({ q, m, x, y }) => (
                <Link
                  key={q.eventId}
                  href={generateEarthquakeLink(q)}
                  prefetch={false}
                  tabIndex={-1}
                  aria-label={`${m.toFixed(1)} · ${q.location} · ${dayjs(q.eventDate).format("DD.MM.YYYY HH:mm")}`}
                >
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
        {tip && (
          <div
            className={`absolute z-20 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 text-xs text-gray-600 dark:text-gray-300 shadow-lg ${tip.touch ? "" : "pointer-events-none"} ${tip.below ? "" : "-translate-y-full"}`}
            style={{ left: tip.left, top: tip.top, width: TIP_WIDTH }}
          >
            <div className="flex items-start gap-2">
              <span
                className="shrink-0 rounded px-1.5 py-0.5 text-sm font-bold text-white"
                style={{ background: Number(tip.quake.magnitude) >= 3 ? dotColor(Number(tip.quake.magnitude)) : "#b45309" }}
              >
                {Number(tip.quake.magnitude).toFixed(1)}
              </span>
              <span className="font-semibold leading-snug text-gray-900 dark:text-white">{tip.quake.location}</span>
            </div>
            <div className="mt-2">{dayjs(tip.quake.eventDate).format("DD.MM.YYYY HH:mm")}</div>
            <div>Derinlik: {Number(tip.quake.depth).toLocaleString("tr-TR")} km</div>
            {tip.touch && (
              <Link href={generateEarthquakeLink(tip.quake)} prefetch={false} className="mt-2 inline-block font-semibold text-primary">
                Ayrıntılar →
              </Link>
            )}
          </div>
        )}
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
