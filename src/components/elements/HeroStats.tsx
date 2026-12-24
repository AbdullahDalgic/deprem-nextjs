"use client";
import { IEarthquake } from "@/utils/interfaces/earthquakes";
import { RiEarthquakeLine } from "react-icons/ri";
import { TbWaveSawTool } from "react-icons/tb";
import { FaMapMarkerAlt } from "react-icons/fa";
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

  const stats = [
    {
      icon: <RiEarthquakeLine className="text-3xl md:text-4xl" />,
      value: last24Hours,
      label: "Son 24 Saat",
      color: "text-red-300 dark:text-red-400",
      accentColor: "from-red-500/30 to-red-600/20",
      href: "/depremler",
    },
    {
      icon: <TbWaveSawTool className="text-3xl md:text-4xl" />,
      value: largestEarthquake ? Number(largestEarthquake.magnitude).toFixed(1) : "-",
      label: "Son 24 Saatin En Büyüğü",
      color: "text-orange-300 dark:text-orange-400",
      accentColor: "from-orange-500/30 to-orange-600/20",
      href: largestEarthquakeLink,
    },
    {
      icon: <FaMapMarkerAlt className="text-3xl md:text-4xl" />,
      value: largestEarthquake?.location || "-",
      label: "Konum",
      color: "text-blue-300 dark:text-blue-400",
      accentColor: "from-blue-500/30 to-blue-600/20",
      isLocation: true,
      href: largestEarthquakeLink,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8">
      {stats.map((stat, index) => {
        const CardContent = (
          <>
            {/* Animated background gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.accentColor} opacity-30 group-hover:opacity-40 transition-opacity duration-300`}></div>
            
            {/* Content */}
            <div className="relative flex items-start justify-between z-10 w-full">
              <div className="flex-1 w-full">
                <div className={`${stat.color} mb-3 drop-shadow-lg`}>{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2 drop-shadow-md">
                  {stat.isLocation ? (
                    <span className="text-lg md:text-xl font-semibold line-clamp-2">{stat.value}</span>
                  ) : (
                    stat.value
                  )}
                </div>
                <div className="text-sm md:text-base text-white/90 dark:text-white/80 font-medium">
                  {stat.label}
                </div>
              </div>
            </div>
            
            {/* Shine effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          </>
        );

        const commonClassName = "group relative rounded-2xl p-6 md:p-8 bg-white/10 dark:bg-white/5 backdrop-blur-md border border-white/20 dark:border-white/10 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:bg-white/15 dark:hover:bg-white/10 overflow-hidden flex items-start";

        return stat.href ? (
          <Link
            key={index}
            href={stat.href}
            className={commonClassName}
          >
            {CardContent}
          </Link>
        ) : (
          <div
            key={index}
            className={commonClassName}
          >
            {CardContent}
          </div>
        );
      })}
    </div>
  );
}
