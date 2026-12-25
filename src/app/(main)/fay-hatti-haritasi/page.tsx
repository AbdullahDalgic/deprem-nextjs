import Link from "next/link";
import Article, { H2, List, P } from "@/components/elements/article/Article";
import ExpertNotes from "@/components/elements/article/ExpertNotes";
import QuakeMap from "@/components/elements/map/QuakeMap";
import { fetchMapQuakes } from "@/utils/api/fetchMapQuakes";
import { PROVINCE_FAULTS } from "@/utils/data/provinceFaults";
import { PROVINCE_ZONE, TectonicZone, ZONES } from "@/utils/data/tectonics";
import { TURKEY_PROVINCES } from "@/utils/data/turkeyProvinces";
import SeoData from "@/utils/helpers/seo";
import { generateProvinceLink } from "@/utils/helpers/urls";

const TITLE = "Türkiye fay hattı haritası";
const DESCRIPTION =
  "Kuzey Anadolu, Doğu Anadolu ve Batı Anadolu fay hatları ile son depremler tek haritada. Hangi ilden fay hattı geçiyor, evinizin yakınındaki fayı nereden öğrenirsiniz?";

export const generateMetadata = () =>
  SeoData({ title: "Türkiye Fay Hattı Haritası: Hangi İlden Geçiyor?", description: DESCRIPTION, url: "/fay-hatti-haritasi" });

const link = "text-primary hover:underline";

export default async function FaultMapPage() {
  const quakes = await fetchMapQuakes();
  const zones: TectonicZone[] = ["kuzey", "marmara", "guneydogu", "ege", "dogu", "ic"];

  return (
    <Article
      title={TITLE}
      description={DESCRIPTION}
      path="/fay-hatti-haritasi"
      updated="2026-12-25"
      wide
      sources={[
        { title: "EFSM20: Avrupa Fay Kaynak Modeli (Basili vd., 2022), CC BY 4.0", url: "https://doi.org/10.13127/efsm20" },
        { title: "MTA Türkiye diri fay haritaları", url: "https://www.mta.gov.tr/hizmetler/harita-hizmetleri-1/diri-fay-haritalari" },
        { title: "AFAD Türkiye deprem tehlike haritası", url: "https://tdth.afad.gov.tr" },
        { title: "USGS deprem kataloğu", url: "https://earthquake.usgs.gov/earthquakes/search/" },
      ]}
    >
      <QuakeMap earthquakes={quakes} faults caption={`Ana diri faylar ve son ${quakes.length} deprem.`} />

      <H2>Türkiye&apos;nin başlıca fay hatları</H2>
      <P>
        Türkiye, Avrasya, Arap ve Afrika levhalarının arasında sıkışan Anadolu bloğunun üzerindedir. Arap levhası kuzeye
        ilerledikçe Anadolu batıya doğru kayar. Bu hareketin büyük bölümü iki uzun fay zonu boyunca olur: kuzeyde Kuzey Anadolu,
        güneydoğuda Doğu Anadolu Fay Zonu.
      </P>
      <div className="space-y-6">
        {zones.map((zone) => (
          <div key={zone}>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{ZONES[zone].title}</h3>
            <P>{ZONES[zone].text}</P>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {TURKEY_PROVINCES.filter((p) => PROVINCE_ZONE[p.slug] === zone).map((p, i) => (
                <span key={p.slug}>
                  {i > 0 && ", "}
                  <Link href={generateProvinceLink(p.slug)} prefetch={false} className={link}>{p.name}</Link>
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>

      <H2>Hangi illerden fay hattı geçmiyor?</H2>
      <P>
        Haritadaki modelde şu illerin sınırları içinden geçen fay izi yok:{" "}
        {TURKEY_PROVINCES.filter((p) => PROVINCE_FAULTS[p.slug]?.nearestKm > 0).map((p) => `${p.name} (${PROVINCE_FAULTS[p.slug].nearestKm} km)`).join(", ")}
        . Parantez içindeki sayı, en yakın fay izinin il sınırına uzaklığıdır.
      </P>
      <P>
        Bu liste &quot;depremsiz iller&quot; listesi değildir. İstanbul buna iyi bir örnek: Kuzey Anadolu Fay Zonu&apos;nun ana
        kolu kentin karasından değil, hemen güneyindeki Marmara Denizi&apos;nden geçer. Sarsıntı onlarca, büyük depremlerde
        yüzlerce kilometre öteye ulaşır; hasarı faya uzaklık kadar zemin ve binanın dayanıklılığı belirler.
      </P>

      <H2>Fay türleri</H2>
      <List
        items={[
          <><strong>Sağ yanal:</strong> Fayın karşı tarafı size göre sağa kayar. Kuzey Anadolu Fay Zonu böyledir.</>,
          <><strong>Sol yanal:</strong> Karşı taraf sola kayar. Doğu Anadolu Fay Zonu böyledir.</>,
          <><strong>Normal:</strong> Yer kabuğu gerilir, bir blok aşağı iner. Ege&apos;de yaygındır.</>,
          <><strong>Ters:</strong> Yer kabuğu sıkışır, bir blok diğerinin üzerine çıkar. Doğu ve Güneydoğu Anadolu&apos;da görülür.</>,
        ]}
      />

      <H2>Evimin yakınından fay geçiyor mu?</H2>
      <P>
        Bu haritadaki çizgiler bölgesel ölçekte ve genelleştirilmiştir; bir mahalle ya da parsel için kullanılamaz. Ayrıntılı bilgi
        için MTA&apos;nın{" "}
        <a className={link} href="https://www.mta.gov.tr/hizmetler/harita-hizmetleri-1/diri-fay-haritalari" target="_blank" rel="noopener">diri fay haritalarına</a>,
        bulunduğunuz noktada beklenen sarsıntı için AFAD&apos;ın{" "}
        <a className={link} href="https://tdth.afad.gov.tr" target="_blank" rel="noopener">deprem tehlike haritasına</a> bakın.
        Binanızın durumunu ise ancak yetkili bir mühendislik incelemesi gösterir.
      </P>

      <ExpertNotes />

      <H2>İlgili sayfalar</H2>
      <List
        items={[
          <Link key="1" className={link} href="/depremler/il">İllere göre depremler</Link>,
          <Link key="2" className={link} href="/rehber/buyukluk-ve-siddet-farki">Büyüklük ve şiddet farkı</Link>,
          <Link key="3" className={link} href="/rehber/deprem-aninda-ne-yapilmali">Deprem anında ne yapılmalı?</Link>,
        ]}
      />
    </Article>
  );
}
