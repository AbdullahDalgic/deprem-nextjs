import Link from "next/link";
import { districtLabel } from "@/utils/helpers/place";
import { generateDistrictLink } from "@/utils/helpers/urls";
import { IDistrictListItem } from "@/utils/interfaces/provinces";

interface IDistrictLinks {
  province: string;
  title: string;
  districts: IDistrictListItem[];
}

/** Az kaydı olan ilçe sayfaları aramaya kapalı; onlara bağlantı verilmez (backend: DistrictHubService::MIN_QUAKES). */
const MIN_QUAKES = 5;

/** İlçe sayfalarına bağlantılar; sayı, kayıtlardaki toplam deprem. */
export default function DistrictLinks({ province, title, districts }: IDistrictLinks) {
  const linked = districts.filter((d) => d.count >= MIN_QUAKES);
  if (!linked.length) return null;
  return (
    <section className="mt-8">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{title}</h2>
      <ul className="flex flex-wrap gap-2">
        {linked.map((d) => (
          <li key={d.slug}>
            <Link
              href={generateDistrictLink(province, d.slug)}
              prefetch={false}
              className="inline-block px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700 text-sm text-gray-700 dark:text-gray-300 hover:border-primary hover:text-primary transition-colors"
            >
              {districtLabel(d)} <span className="text-gray-500 dark:text-gray-400">{d.count.toLocaleString("tr-TR")}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
