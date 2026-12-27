/** Yayımlanmış çalışmalardan ve kurum açıklamalarından özetler. Yeni madde eklerken kaynağı mutlaka açıp doğrula. */
const NOTES = [
  {
    who: "Murru, Akinci, Falcone ve arkadaşları (2016)",
    what: "Marmara için hazırladıkları modelde, İstanbul'u ilgilendiren 7,3'ten büyük bir depremin 30 yıl içindeki olasılığını %35 hesapladılar. Son depremden bu yana geçen süre ve fayların birbirine aktardığı gerilme hesaba katılınca oran %47'ye çıkıyor.",
    source: "Journal of Geophysical Research",
    url: "https://pubs.usgs.gov/publication/70174292",
  },
  {
    who: "ABD Jeoloji Araştırmaları Kurumu (USGS)",
    what: "Bugüne kadar hiçbir bilim insanı büyük bir depremi önceden bilemedi. Bir bölge için ancak belli yıllar içindeki olasılık hesaplanabilir; yer, zaman ve büyüklüğü birlikte veren bir tahmin şu an mümkün değil.",
    source: "USGS",
    url: "https://www.usgs.gov/faqs/can-you-predict-earthquakes",
  },
  {
    who: "Maden Tetkik ve Arama Genel Müdürlüğü (MTA)",
    what: "Türkiye Diri Fay Haritası Haziran 2026'da 13 yıl sonra yenilendi. Haritadaki diri fay sayısı 485'ten 700'e çıktı. Artış, ayrıntılı saha çalışmaları ve akademik araştırmalardan gelen yeni verilere dayanıyor.",
    source: "TRT Haber, MTA Genel Müdürü Vedat Yanık'ın açıklaması",
    url: "https://www.trthaber.com/haber/gundem/turkiye-diri-fay-haritasinda-fay-sayisi-700e-cikti-948939.html",
  },
];

export default function ExpertNotes() {
  return (
    <section>
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mt-10 mb-3">Uzmanlar ne diyor?</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {NOTES.map((n) => (
          <div key={n.url} className="rounded-lg border border-gray-200 dark:border-gray-700 p-4">
            <h3 className="font-bold text-gray-900 dark:text-white mb-2">{n.who}</h3>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">{n.what}</p>
            <a href={n.url} target="_blank" rel="noopener" className="text-sm text-primary dark:text-primary-400 underline underline-offset-2">{n.source}</a>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
        Yayımlanmış çalışmaların ve kurum açıklamalarının özetidir; Deprem Wiki&apos;ye verilmiş özel görüşler değildir.
      </p>
    </section>
  );
}
