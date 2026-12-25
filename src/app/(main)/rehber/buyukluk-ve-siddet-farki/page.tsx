import Link from "next/link";
import Article, { H2, List, P } from "@/components/elements/article/Article";
import SeoData from "@/utils/helpers/seo";

const TITLE = "Deprem büyüklüğü ve şiddeti arasındaki fark";
const DESCRIPTION = "Büyüklük depremin kaynağındaki enerjiyi, şiddet bulunduğunuz yerdeki etkisini anlatır. 6,0 ile 7,0 arasındaki fark, ML ve Mw, artçı ve öncü deprem nedir?";
const PATH = "/rehber/buyukluk-ve-siddet-farki";

export const generateMetadata = () =>
  SeoData({ title: "Deprem Büyüklüğü ve Şiddeti Farkı Nedir?", description: DESCRIPTION, url: PATH, type: "article" });

const ROWS = [
  ["4,0", "1"],
  ["5,0", "yaklaşık 32"],
  ["6,0", "yaklaşık 1.000"],
  ["7,0", "yaklaşık 32.000"],
];

export default function MagnitudeIntensity() {
  return (
    <Article
      title={TITLE}
      description={DESCRIPTION}
      path={PATH}
      updated="2026-12-25"
      category={{ title: "Deprem rehberi", path: "/rehber" }}
      sources={[
        { title: "USGS: Büyüklük ve şiddet arasındaki fark (İngilizce)", url: "https://www.usgs.gov/faqs/what-difference-between-magnitude-and-intensity-what-modified-mercalli-intensity-scale" },
        { title: "USGS: Öncü ve artçı depremler (İngilizce)", url: "https://www.usgs.gov/faqs/foreshocks-aftershocks-whats-difference" },
        { title: "USGS: Büyüklük türleri (İngilizce)", url: "https://www.usgs.gov/faqs/moment-magnitude-richter-scale-what-are-different-magnitude-scales-and-why-are-there-so-many" },
      ]}
    >
      <P>
        Büyüklük, depremin kaynağında ne kadar güçlü olduğunu gösterir ve her yerde aynıdır. Şiddet ise bulunduğunuz yerde ne kadar
        sarsıldığınızı ve ne kadar hasar oluştuğunu anlatır; yere göre değişir.
      </P>
      <P>
        Bir ampul gibi düşünebilirsiniz: ampulün gücü (büyüklük) tektir, ama odanın köşesine düşen ışık (şiddet) ampule ne kadar
        yakın olduğunuza göre değişir.
      </P>
      <H2>Bir birim büyüklük ne kadar fark eder?</H2>
      <P>
        Büyüklük ölçeği logaritmiktir. Bir birim artınca ölçülen yer hareketi yaklaşık 10 kat, açığa çıkan enerji yaklaşık 32 kat
        artar. İki birim, yaklaşık 1.000 kat enerji demektir.
      </P>
      <table className="w-full max-w-md text-left text-gray-700 dark:text-gray-300 mb-4">
        <thead>
          <tr className="border-b border-gray-300 dark:border-gray-700">
            <th className="py-2 font-bold">Büyüklük</th>
            <th className="py-2 font-bold">4,0&apos;a göre enerji (kat)</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([m, e]) => (
            <tr key={m} className="border-b border-gray-200 dark:border-gray-800">
              <td className="py-2">{m}</td>
              <td className="py-2">{e}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <H2>Şiddeti ne belirler?</H2>
      <List
        items={[
          "Merkez üssüne ve kırılan faya uzaklık",
          "Derinlik: sığ depremler yüzeyde daha kuvvetli hissedilir",
          "Zemin: gevşek ve sulu zeminler sarsıntıyı büyütebilir",
          "Binanın dayanıklılığı: aynı sokakta iki bina çok farklı hasar görebilir",
        ]}
      />
      <P>Şiddet, Mercalli ölçeğinde Romen rakamlarıyla yazılır: I hissedilmez, XII neredeyse tam yıkımdır.</P>
      <H2>Neden kurumlar farklı büyüklük açıklıyor?</H2>
      <P>
        Kandilli, AFAD ve USGS farklı istasyonlar ve farklı yöntemler kullanır. Küçük depremlerde genellikle yerel büyüklük (ML),
        büyüklerde moment büyüklüğü (Mw) verilir. Birkaç ondalık fark olağandır; ilk açıklanan değer sonradan da düzeltilebilir.
      </P>
      <H2>Öncü, ana ve artçı deprem</H2>
      <P>
        Aynı bölgedeki dizinin en büyüğüne ana deprem, ondan sonra gelen daha küçüklere artçı, öncekilere öncü deprem denir. Bir
        depremin öncü olduğu ancak daha büyüğü gerçekleşince anlaşılır; önceden bilinemez. Artçılar günlerce, büyük depremlerden
        sonra yıllarca sürebilir.
      </P>
      <P>
        <Link className="text-primary hover:underline" href="/depremler">Son depremlerin büyüklüklerine</Link> ya da{" "}
        <Link className="text-primary hover:underline" href="/fay-hatti-haritasi">fay hattı haritasına</Link> bakabilirsiniz.
      </P>
    </Article>
  );
}
