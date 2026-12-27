import ActionLink from "@/components/elements/nav/ActionLink";
import { PAGES } from "@/components/elements/nav/pages";
import { HISTORIC_QUAKES, PROVINCE_FAULTS } from "@/utils/data/provinceFaults";
import { PROVINCE_ZONE, ZONES } from "@/utils/data/tectonics";

const TYPES = ["sağ yanal", "sol yanal", "normal", "ters"];
const mag = (m: number) => m.toFixed(1).replace(".", ",");
const link = "text-primary dark:text-primary-400 underline underline-offset-2";

/** İlin fayları ve 1900'den beri yakınındaki büyük depremler; hepsi kaynaklı veriden yazılır. */
export default function ProvinceFaults({ slug, name }: { slug: string; name: string }) {
  const data = PROVINCE_FAULTS[slug];
  const zone = ZONES[PROVINCE_ZONE[slug]];
  if (!data || !zone) return null;

  const total = data.counts.reduce((a, b) => a + b, 0);
  const types = data.counts
    .map((n, i) => ({ n, label: TYPES[i] }))
    .filter((t) => t.n > 0)
    .sort((a, b) => b.n - a.n)
    .map((t) => `${t.n} ${t.label}`)
    .join(", ");
  const quakes = data.quakes.map(([i, km]) => ({ ...HISTORIC_QUAKES[i], km }));

  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{name} fay hatları ve deprem geçmişi</h2>
      <div className="space-y-3 text-gray-700 dark:text-gray-300">
        <p>
          {total > 0
            ? `Avrupa fay modeli EFSM20'ye göre il sınırları içinden ${total} fay izi geçiyor (${types}).`
            : `Avrupa fay modeli EFSM20'de il sınırları içinden geçen fay izi yok; en yakın iz il sınırına yaklaşık ${data.nearestKm} km uzakta.`}{" "}
          Bu model yalnızca büyük deprem üretebilecek ana fayları içerir; kısa ve yerel faylar burada görünmez.
        </p>
        <p>
          <strong className="text-gray-900 dark:text-white">{zone.title}.</strong> {zone.text}
        </p>
      </div>

      <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-6 mb-2">
        1900&apos;den beri yakındaki büyük depremler
      </h3>
      {quakes.length > 0 ? (
        <>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            Merkez üssü ilde ya da il sınırına en çok 50 km uzakta olan, 6,5 ve üzeri depremler.
          </p>
          <ul className="divide-y divide-gray-200 dark:divide-gray-800 border-y border-gray-200 dark:border-gray-800">
            {quakes.map((q) => (
              <li key={`${q.year}-${q.place}-${q.magnitude}`} className="flex items-center gap-4 py-2 text-sm">
                <span className="w-10 font-bold text-gray-900 dark:text-white">{mag(q.magnitude)}</span>
                <span className="w-12 text-gray-600 dark:text-gray-400">{q.year}</span>
                <span className="flex-1 text-gray-800 dark:text-gray-200">{q.place}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {q.km === 0 ? "il içinde" : `sınıra ${q.km} km`}
                </span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="text-gray-700 dark:text-gray-300">
          USGS kataloğunda, merkez üssü ilde ya da il sınırına 50 km uzaklıkta 6,5 ve üzeri deprem yok. Daha uzaktaki
          büyük depremler ilde yine de hissedilmiş olabilir.
        </p>
      )}

      <p className="text-xs text-gray-500 dark:text-gray-400 mt-4">
        Kaynaklar:{" "}
        <a className={link} href="https://doi.org/10.13127/efsm20" target="_blank" rel="noopener">EFSM20 (Basili vd., 2022)</a>,{" "}
        <a className={link} href="https://earthquake.usgs.gov/earthquakes/search/" target="_blank" rel="noopener">USGS deprem kataloğu</a>.
        Büyüklükler AFAD ve Kandilli&apos;nin açıkladığından biraz farklı olabilir. Evinizin yakınındaki faylar için{" "}
        <a className={link} href="https://www.mta.gov.tr/hizmetler/harita-hizmetleri-1/diri-fay-haritalari" target="_blank" rel="noopener">MTA diri fay haritasına</a>{" "}
        bakın.
      </p>
      <ActionLink href={PAGES.faults.href} icon={PAGES.faults.icon} className="mt-4 w-full sm:w-auto">{PAGES.faults.title}</ActionLink>
    </section>
  );
}
