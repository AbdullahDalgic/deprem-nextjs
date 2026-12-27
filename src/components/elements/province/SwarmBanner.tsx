import Link from "next/link";
import { formatTr } from "@/utils/helpers/date";
import { generateNewsLink } from "@/utils/helpers/urls";
import { IProvinceSwarm } from "@/utils/interfaces/provinces";

interface ISwarmBanner {
  swarm: IProvinceSwarm;
  locative: string;
}

/** İl sayfasının en üstünde, onaylanmış ve sürmekte olan deprem dizisi için uyarı bandı. */
export default function SwarmBanner({ swarm, locative }: ISwarmBanner) {
  const since = formatTr(swarm.started_at, "D MMMM HH:mm");
  const heading =
    swarm.type === "aftershock"
      ? `${locative} artçı depremler sürüyor`
      : `${locative} deprem hareketliliği sürüyor`;

  return (
    <div
      role="status"
      className="mb-6 rounded-lg border border-red-300 dark:border-red-900 bg-red-50 dark:bg-red-950/40 p-4 md:p-5"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-red-700 dark:text-red-400 mb-1">
        Canlı takip
      </p>
      <p className="font-bold text-gray-900 dark:text-white text-lg leading-snug">{heading}</p>
      <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">
        {since} bu yana {swarm.count} deprem, en büyüğü {Number(swarm.max_magnitude).toFixed(1)}.
      </p>
      <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
        Deprem dizilerinin daha büyük bir depreme öncülük edip etmeyeceği önceden bilinemez; bu veriler bir
        tahmin değildir.
      </p>
      <Link
        href={generateNewsLink(swarm.news as any)}
        className="flex sm:inline-flex min-h-11 items-center justify-center gap-2 mt-3 px-5 rounded-lg bg-red-700 hover:bg-red-800 text-sm font-semibold text-white transition-colors"
      >
        Canlı haberi oku <i className="fas fa-arrow-right" aria-hidden="true"></i>
      </Link>
    </div>
  );
}
