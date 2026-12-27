import Link from "next/link";
import Article, { H2, List, P } from "@/components/elements/article/Article";
import { PAGES } from "@/components/elements/nav/pages";
import SeoData from "@/utils/helpers/seo";

const TITLE = "Deprem anında ne yapılmalı?";
const DESCRIPTION = "Deprem anında evde, dışarıda ve araçta yapılacaklar: çök, kapan, tutun. Sarsıntı bittikten sonraki ilk adımlar, AFAD önerileriyle.";
const PATH = "/rehber/deprem-aninda-ne-yapilmali";

export const generateMetadata = () =>
  SeoData({ title: "Deprem Anında Ne Yapılmalı? Çök, Kapan, Tutun", description: DESCRIPTION, url: PATH, type: "article" });

const link = "text-primary dark:text-primary-400 underline underline-offset-2";

export default function DuringQuake() {
  return (
    <Article
      title={TITLE}
      description={DESCRIPTION}
      path={PATH}
      updated="2026-12-25"
      category={{ title: "Deprem rehberi", path: "/rehber" }}
      related={[PAGES.kit, PAGES.magnitude, PAGES.today]}
      sources={[
        { title: "AFAD: Deprem anında neler yapmalısınız?", url: "https://www.afad.gov.tr/deprem-aninda-neler-yapmalisiniz" },
        { title: "AFAD: Deprem öncesi, anı ve sonrası alabileceğiniz önlemler", url: "https://www.afad.gov.tr/deprem-oncesi-ani-ve-sonrasi-alabileceginiz-onlemleri-biliyor-musunuz" },
        { title: "İstanbul AFAD: Deprem sonrası ilk 6 saate dikkat", url: "https://istanbul.afad.gov.tr/deprem-sonrasi-ilk-6-saate-dikkat---basin-bulteni" },
      ]}
    >
      <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 md:p-5 mb-6">
        <p className="font-bold text-gray-900 dark:text-white mb-1">Kısaca: çök, kapan, tutun.</p>
        <p className="text-gray-700 dark:text-gray-300">
          Diz üstü çökün, baş ve ensenizi koruyun, sabit bir yere tutunun. Sarsıntı bitene kadar bulunduğunuz yerde kalın; merdivene,
          asansöre ya da çıkışa koşmayın.
        </p>
      </div>
      <H2>Bina içindeyseniz</H2>
      <List
        items={[
          "Cam, pencere, avize ve sabitlenmemiş dolaplardan uzaklaşın.",
          "Sağlam bir masanın altına girin ya da sağlam bir eşyanın yanına çökün; başınızı kollarınızla veya yastıkla koruyun.",
          "Balkona çıkmayın, asansör ve merdiven kullanmayın.",
          "Sarsıntı sürerken binadan çıkmaya çalışmayın.",
        ]}
      />
      <H2>Dışarıdaysanız</H2>
      <List
        items={[
          "Binalardan, duvar diplerinden, direklerden, elektrik hatlarından ve ağaçlardan uzak, açık bir yere geçin.",
          "Deniz kıyısından uzaklaşın; büyük depremlerden sonra tsunami oluşabilir.",
          "Yamaçların altında durmayın; toprak ya da kaya kayabilir.",
        ]}
      />
      <H2>Araçtaysanız</H2>
      <List
        items={[
          "Yolu kapatmadan sağa yanaşıp durun; köprü, üst geçit ve tünelden uzak bir yer seçin.",
          "Güvenli bir yerdeyseniz sarsıntı bitene kadar araçta kalın.",
          "Kapalı otoparktaysanız araçtan çıkın, yanına yan yatıp baş ve boynunuzu koruyun.",
        ]}
      />
      <H2>Sarsıntı bittikten sonra</H2>
      <List
        items={[
          "Önce kendinizi, sonra çevrenizdekileri kontrol edin.",
          "Çıkmadan önce mümkünse elektrik, gaz ve su vanalarını kapatın. Gaz kokusu alırsanız kibrit, çakmak ve elektrik düğmesi kullanmayın.",
          <>Çantanızı alıp toplanma alanına gidin. Yerini şimdiden{" "}
            <a className={link} href="https://www.turkiye.gov.tr/afet-ve-acil-durum-yonetimi-acil-toplanma-alani-sorgulama" target="_blank" rel="noopener">e-Devlet&apos;ten öğrenin</a>.</>,
          "Artçı depremler olabilir; hasarlı binaya girmeyin.",
          "Telefon hatlarını meşgul etmeyin, mesaj ya da internet kullanın. Acil durumda 112'yi arayın.",
          "Yolları acil yardım araçlarına bırakın. İstanbul AFAD, ilk 6 saatte araç kullanmamayı öneriyor.",
        ]}
      />
      <H2>Şimdiden yapabilecekleriniz</H2>
      <List
        items={[
          "Dolap, kitaplık, televizyon ve şofbeni duvara sabitleyin. Yatağın üstüne ağır eşya asmayın.",
          "Aileyle buluşma noktası belirleyin ve çök–kapan–tutun tatbikatı yapın.",
          "Binanızın depreme dayanıklılığını yetkili kuruluşlara inceletin.",
          <><a className={link} href="https://www.dask.gov.tr" target="_blank" rel="noopener">Zorunlu deprem sigortanızı</a> yenileyin.</>,
          <><Link className={link} href="/rehber/deprem-cantasi">Deprem çantanızı</Link> hazırlayın.</>,
        ]}
      />
    </Article>
  );
}
