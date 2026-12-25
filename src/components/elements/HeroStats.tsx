import { IEarthquake } from "@/utils/interfaces/earthquakes";
import dayjs from "dayjs";
import { parseTr } from "@/utils/helpers/date";
import Link from "next/link";
import { generateEarthquakeLink } from "@/utils/helpers/urls";

interface HeroStatsProps {
  earthquakes: IEarthquake[];
  /** API'nin gerçek 24 saatlik özeti; yoksa (eski API) son kayıtlardan hesaplanır. */
  last24h?: { count: number; largest: IEarthquake | null } | null;
}

export default function HeroStats({ earthquakes, last24h }: HeroStatsProps) {
  // Son kayıtlar yalnızca son birkaç dakikayı kapsar; doğru değer API'nin 24 saatlik özetidir.
  const fallbackLargest = earthquakes.length > 0
    ? earthquakes.reduce((prev, current) =>
        Number(current.magnitude) > Number(prev.magnitude) ? current : prev
      )
    : null;
  const largestEarthquake = last24h ? last24h.largest : fallbackLargest;

  const largestEarthquakeLink = largestEarthquake
    ? generateEarthquakeLink(largestEarthquake)
    : null;

  const last24Hours = last24h
    ? last24h.count
    : earthquakes.filter((eq) => dayjs().diff(parseTr(eq.eventDate), "hour") < 24).length;

  const tile =
    "rounded-lg bg-white/10 border border-white/20 px-3 py-2 md:px-5 md:py-3 text-white hover:bg-white/20 transition-colors";

  const largest = (
    <>
      <span className="block text-2xl md:text-3xl font-bold">
        {largestEarthquake ? Number(largestEarthquake.magnitude).toFixed(1) : "-"}
      </span>
      <span className="block text-xs md:text-sm text-white/90">Son 24 saatin en büyüğü</span>
      {largestEarthquake && (
        <span className="block text-xs text-white/90 truncate">{largestEarthquake.location}</span>
      )}
    </>
  );

  return (
    <div className="grid grid-cols-[2fr_3fr] gap-3 md:w-[26rem] md:flex-shrink-0">
      <Link href="/depremler/bugun" className={tile}>
        <span className="block text-2xl md:text-3xl font-bold">{last24Hours}</span>
        <span className="block text-xs md:text-sm text-white/90">Son 24 saatte deprem</span>
      </Link>
      {largestEarthquakeLink ? (
        <Link href={largestEarthquakeLink} className={`${tile} min-w-0`}>{largest}</Link>
      ) : (
        <div className={`${tile} min-w-0`}>{largest}</div>
      )}
    </div>
  );
}
