"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { TURKEY_PROVINCES, TURKEY_VIEWBOX } from "@/utils/data/turkeyProvinces";
import { generateProvinceLink } from "@/utils/helpers/urls";
import { IProvinceListItem } from "@/utils/interfaces/provinces";

interface ITurkeyMap {
  provinces: IProvinceListItem[];
}

const { width: W, height: H } = TURKEY_VIEWBOX;
const MAX_ZOOM = 8;
/** İl adlarının ekrandaki en küçük boyutu (px); sayılar 1 px daha büyük. */
const MIN_LABEL_PX = 9;

// Açık kırmızıdan koyu kırmızıya; deprem olmayan il nötr kalır.
const STOPS: [number, number, number][] = [
  [254, 226, 226],
  [248, 113, 113],
  [220, 38, 38],
  [127, 29, 29],
];

const mix = (t: number) => {
  const p = Math.min(1, Math.max(0, t)) * (STOPS.length - 1);
  const i = Math.min(STOPS.length - 2, Math.floor(p));
  const f = p - i;
  const c = STOPS[i].map((v, k) => Math.round(v + (STOPS[i + 1][k] - v) * f));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};

type View = { k: number; x: number; y: number };

const clamp = (v: View): View => {
  const k = Math.min(MAX_ZOOM, Math.max(1, v.k));
  return {
    k,
    x: Math.min(0, Math.max(W - W * k, v.x)),
    y: Math.min(0, Math.max(H - H * k, v.y)),
  };
};

/**
 * İllere göre son 30 günün deprem sayısı: renk yoğunluğu (logaritmik) ve il üzerinde sayı.
 * Yakınlaştırma: iki parmak, çift dokunma, Ctrl/⌘ + tekerlek ya da +/− düğmeleri. Yakınken tek parmakla kaydırılır.
 * Yazılar ekranda okunamayacak kadar küçükse gizlenir, yakınlaştırınca görünür.
 */
export default function TurkeyMap({ provinces }: ITurkeyMap) {
  const router = useRouter();
  const svgRef = useRef<SVGSVGElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<View>({ k: 1, x: 0, y: 0 });
  // 0: henüz ölçülmedi; ölçülene kadar yazı gösterilmez (mobilde okunmaz yazının bir an görünmesini önler).
  const [pxPerUnit, setPxPerUnit] = useState(0);
  const [hover, setHover] = useState<{ slug: string; left: number; top: number } | null>(null);

  const bySlug = useMemo(() => new Map(provinces.map((p) => [p.slug, p])), [provinces]);
  const max = useMemo(() => Math.max(1, ...provinces.map((p) => p.count_30d)), [provinces]);
  const shade = useCallback(
    (count: number) => (count > 0 ? Math.log1p(count) / Math.log1p(max) : -1),
    [max]
  );

  // Ekran ölçeği: yazıların okunur olup olmadığına karar vermek için.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    setPxPerUnit(el.clientWidth / W);
    const ro = new ResizeObserver(() => setPxPerUnit(el.clientWidth / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /** Ekran koordinatını viewBox koordinatına çevirir. */
  const toSvg = (clientX: number, clientY: number) => {
    const r = svgRef.current!.getBoundingClientRect();
    return { x: ((clientX - r.left) / r.width) * W, y: ((clientY - r.top) / r.height) * H };
  };

  const zoomAt = useCallback((factor: number, px: number, py: number) => {
    setView((v) => {
      const k = Math.min(MAX_ZOOM, Math.max(1, v.k * factor));
      const f = k / v.k;
      return clamp({ k, x: px - (px - v.x) * f, y: py - (py - v.y) * f });
    });
  }, []);

  // Tekerlek yalnızca Ctrl/⌘ ile yakınlaştırır; sayfa kaydırmasını engellemez. (passive: false için elle bağlanır.)
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const p = toSvg(e.clientX, e.clientY);
      zoomAt(Math.exp(-e.deltaY * 0.0025), p.x, p.y);
    };
    svg.addEventListener("wheel", onWheel, { passive: false });
    return () => svg.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  // Sürükleme / iki parmakla yakınlaştırma.
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<{ dist: number; mid: { x: number; y: number } } | null>(null);
  const moved = useRef(0);
  const lastTap = useRef(0);

  const onPointerDown = (e: React.PointerEvent) => {
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 1) moved.current = 0;
    gesture.current = null;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const prev = pointers.current.get(e.pointerId);
    if (!prev) return;
    const pts = Array.from(pointers.current.values());
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size >= 2) {
      const [a, b] = Array.from(pointers.current.values());
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const mid = toSvg((a.x + b.x) / 2, (a.y + b.y) / 2);
      const g = gesture.current;
      if (g) {
        const f = dist / g.dist;
        setView((v) => {
          const k = Math.min(MAX_ZOOM, Math.max(1, v.k * f));
          const r = k / v.k;
          return clamp({ k, x: mid.x - (g.mid.x - v.x) * r, y: mid.y - (g.mid.y - v.y) * r });
        });
      }
      gesture.current = { dist, mid };
      moved.current += 10;
      return;
    }

    if (pts.length === 1 && view.k > 1) {
      const r = svgRef.current!.getBoundingClientRect();
      const dx = ((e.clientX - prev.x) / r.width) * W;
      const dy = ((e.clientY - prev.y) / r.height) * H;
      moved.current += Math.abs(e.clientX - prev.x) + Math.abs(e.clientY - prev.y);
      setView((v) => clamp({ ...v, x: v.x + dx, y: v.y + dy }));
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!pointers.current.delete(e.pointerId)) return;
    if (pointers.current.size < 2) gesture.current = null;
    // Çift dokunma: yakınlaştır (en yakındaysa sıfırla).
    if (e.pointerType === "touch" && moved.current < 8) {
      const now = Date.now();
      if (now - lastTap.current < 300) {
        const p = toSvg(e.clientX, e.clientY);
        if (view.k >= MAX_ZOOM - 0.01) setView({ k: 1, x: 0, y: 0 });
        else zoomAt(2, p.x, p.y);
        lastTap.current = 0;
        moved.current = 100; // bu dokunma il sayfasına gitmesin
        return;
      }
      lastTap.current = now;
    }
  };

  /** Sürükleme ya da çift dokunma sonrası bağlantıya gitme; tek dokunuş kısa bir gecikmeyle gider. */
  const onProvinceClick = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    if (moved.current >= 8) return;
    const href = generateProvinceLink(slug);
    if (e.metaKey || e.ctrlKey) {
      window.open(href, "_blank");
      return;
    }
    // Dokunmatikte ikinci dokunuşu (çift dokunma) beklemek için.
    const tapAt = lastTap.current;
    window.setTimeout(() => {
      if (lastTap.current === tapAt && moved.current < 8) router.push(href);
    }, tapAt ? 320 : 0);
  };

  const showHover = (e: React.MouseEvent, slug: string) => {
    const r = wrapRef.current!.getBoundingClientRect();
    setHover({ slug, left: e.clientX - r.left, top: e.clientY - r.top });
  };

  const screenScale = pxPerUnit * view.k;
  // Yazı ekranda en az MIN_LABEL_PX olur; iller bu yazıyı taşıyacak kadar büyük görünmüyorsa hiç gösterilmez.
  const fontSize = Math.max(13 / Math.pow(view.k, 0.55), (MIN_LABEL_PX + 1) / Math.max(screenScale, 0.01));
  const nameSize = Math.max(fontSize * 0.62, MIN_LABEL_PX / Math.max(screenScale, 0.01));
  const showCounts = screenScale >= 0.6;
  const showNames = screenScale >= 1.4;
  const hovered = hover ? bySlug.get(hover.slug) : null;
  const legendMid = Math.round(Math.expm1(Math.log1p(max) / 2));

  // Yakınlaştırma düğmeleri: masaüstünde harita içinde sol alt köşede (deniz), mobilde haritanın altında;
  // küçük haritada bir ilin üstüne binmesin.
  const controls = (position: string) => (
    <div className={`${position} shrink-0 overflow-hidden rounded-md border border-gray-200 dark:border-gray-700 bg-white/95 dark:bg-gray-800/95 shadow-sm`}>
      <button
        type="button"
        aria-label="Yakınlaştır"
        className="w-9 h-9 text-lg font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
        onClick={() => zoomAt(1.6, W / 2, H / 2)}
      >
        +
      </button>
      <button
        type="button"
        aria-label="Uzaklaştır"
        disabled={view.k <= 1}
        className="w-9 h-9 text-lg font-semibold text-gray-700 dark:text-gray-200 border-l border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-40"
        onClick={() => zoomAt(1 / 1.6, W / 2, H / 2)}
      >
        −
      </button>
      {view.k > 1 && (
        <button
          type="button"
          aria-label="Haritayı sıfırla"
          className="w-9 h-9 text-xs text-gray-700 dark:text-gray-200 border-l border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
          onClick={() => setView({ k: 1, x: 0, y: 0 })}
        >
          <i className="fas fa-expand" aria-hidden="true"></i>
        </button>
      )}
    </div>
  );

  return (
    <div>
      <div
        ref={wrapRef}
        className="relative rounded-lg border border-gray-200 dark:border-gray-700 bg-sky-50/60 dark:bg-gray-900 overflow-hidden select-none"
      >
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className="block w-full h-auto"
          style={{ touchAction: view.k > 1 ? "none" : "pan-y" }}
          role="img"
          aria-label="Türkiye il haritası: son 30 günde illere göre deprem sayısı"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onPointerLeave={onPointerUp}
          onMouseLeave={() => setHover(null)}
        >
          <g transform={`translate(${view.x} ${view.y}) scale(${view.k})`}>
            {TURKEY_PROVINCES.map((shape) => {
              const p = bySlug.get(shape.slug);
              const t = shade(p?.count_30d ?? 0);
              return (
                <a
                  key={shape.slug}
                  href={generateProvinceLink(shape.slug)}
                  aria-label={`${shape.name}: son 30 günde ${p?.count_30d ?? 0} deprem`}
                  onClick={(e) => onProvinceClick(e, shape.slug)}
                  onMouseMove={(e) => showHover(e, shape.slug)}
                  onFocus={() => setHover({ slug: shape.slug, left: shape.x * screenScale + view.x * pxPerUnit, top: shape.y * screenScale + view.y * pxPerUnit })}
                  className="outline-none"
                >
                  <path
                    d={shape.d}
                    className={t < 0 ? "fill-gray-100 dark:fill-gray-800" : undefined}
                    style={t < 0 ? undefined : { fill: mix(t) }}
                  />
                </a>
              );
            })}
            {/* İl sınırları tek katmanda ve tek renkte: depremsiz (gri) iller yan yana gelince de ayrılsın. */}
            <g
              fill="none"
              className="stroke-slate-400 dark:stroke-gray-500"
              strokeWidth={0.8}
              strokeLinejoin="round"
              pointerEvents="none"
            >
              {TURKEY_PROVINCES.map((shape) => (
                <path key={shape.slug} d={shape.d} vectorEffect="non-scaling-stroke" />
              ))}
            </g>
            {/* Vurgulanan ilin kenarı en üstte: komşu iller üstüne çizilmesin. */}
            {hover && (
              <path
                d={TURKEY_PROVINCES.find((p) => p.slug === hover.slug)?.d}
                fill="none"
                stroke="#111827"
                strokeWidth={2}
                vectorEffect="non-scaling-stroke"
                strokeLinejoin="round"
                pointerEvents="none"
              />
            )}
            {/* Yazılar ayrı katmanda: komşu il bir sonraki yolda üstüne çizilmesin, tıklamayı engellemesin. */}
            <g pointerEvents="none" textAnchor="middle" fontFamily="inherit">
              {TURKEY_PROVINCES.map((shape) => {
                const p = bySlug.get(shape.slug);
                const count = p?.count_30d ?? 0;
                const dark = shade(count) > 0.5;
                if (!showCounts) return null;
                return (
                  <g key={shape.slug} transform={`translate(${shape.x} ${shape.y})`}>
                    {showNames && (
                      <text
                        y={-fontSize * 0.55}
                        fontSize={nameSize}
                        className={dark ? "fill-white" : "fill-gray-600 dark:fill-gray-300"}
                      >
                        {shape.name}
                      </text>
                    )}
                    <text
                      y={showNames ? fontSize * 0.5 : fontSize * 0.35}
                      fontSize={fontSize}
                      fontWeight={count ? 700 : 600}
                      className={
                        dark ? "fill-white" : count ? "fill-gray-900" : "fill-gray-400 dark:fill-gray-500"
                      }
                    >
                      {count}
                    </text>
                  </g>
                );
              })}
            </g>
          </g>
        </svg>

        {controls("hidden md:flex absolute left-2 bottom-2")}

        {/* Masaüstü ipucu kutusu */}
        {hovered && hover && (
          <div
            className="pointer-events-none absolute z-10 hidden md:block rounded-md bg-gray-900/95 text-white text-xs px-3 py-2 shadow-lg whitespace-nowrap"
            style={{
              // Kenara yakınsa kutuyu imlecin soluna/üstüne al; harita kutusu taşanı kesiyor.
              left: hover.left > pxPerUnit * W - 190 ? hover.left - 180 : hover.left + 14,
              top: hover.top > pxPerUnit * H - 80 ? hover.top - 70 : hover.top + 14,
            }}
          >
            <div className="font-semibold text-sm">{hovered.name}</div>
            <div>Son 30 gün: {hovered.count_30d} deprem</div>
            {hovered.max_30d !== null && <div>En büyüğü: {Number(hovered.max_30d).toFixed(1)}</div>}
          </div>
        )}

      </div>

      <div className="flex items-center gap-3 mt-2 md:mt-0">
          {controls("flex md:hidden")}
        {pxPerUnit > 0 && !showCounts && (
          <p className="text-xs text-gray-600 dark:text-gray-400">
            Sayılar için iki parmakla büyütün ya da iki kez dokunun. İle dokununca sayfası açılır.
          </p>
        )}
      </div>

      {/* Lejant ve kaynak */}
      <div className="flex flex-wrap items-center justify-between gap-3 mt-3 text-xs text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-2">
          <span className="inline-block w-4 h-3 rounded-sm border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800" />
          <span>0</span>
          <span
            className="inline-block w-28 h-3 rounded-sm"
            style={{ background: `linear-gradient(to right, ${mix(0)}, ${mix(0.5)}, ${mix(1)})` }}
          />
          <span>
            1 · {legendMid > 1 ? `${legendMid} · ` : ""}
            {max} deprem
          </span>
        </div>
        <span>
          Son 30 gün · Kandilli · Sınırlar:{" "}
          <Link href="https://www.geoboundaries.org" target="_blank" rel="noopener noreferrer" className="underline">
            geoBoundaries
          </Link>{" "}
          (CC BY 4.0)
        </span>
      </div>
    </div>
  );
}
