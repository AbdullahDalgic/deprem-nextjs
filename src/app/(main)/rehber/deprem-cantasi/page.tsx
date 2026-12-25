import Link from "next/link";
import Article, { H2, List, P } from "@/components/elements/article/Article";
import SeoData from "@/utils/helpers/seo";

const TITLE = "Deprem çantasında neler olmalı?";
const DESCRIPTION = "Deprem çantası listesi: ilk 72 saat için su, gıda, ilaç, belge ve araç gereç. AFAD'ın önerilerine dayanan kontrol listesi.";
const PATH = "/rehber/deprem-cantasi";

export const generateMetadata = () =>
  SeoData({ title: "Deprem Çantasında Neler Olmalı? Kontrol Listesi", description: DESCRIPTION, url: PATH, type: "article" });

export default function QuakeBag() {
  return (
    <Article
      title={TITLE}
      description={DESCRIPTION}
      path={PATH}
      updated="2026-12-25"
      category={{ title: "Deprem rehberi", path: "/rehber" }}
      sources={[
        { title: "AFAD: Afet ve acil durum çantası nasıl hazırlanmalı?", url: "https://www.afad.gov.tr/afet-ve-acil-durum-cantasi-nasil-hazirlanmali" },
        { title: "AFAD: Afet ve acil durum çantası hazırlayın", url: "https://www.afad.gov.tr/afet-ve-acil-durum-cantasi-hazirlayin-basin-bulteni" },
      ]}
    >
      <P>
        Deprem çantası, yardım ekipleri size ulaşana kadar geçebilecek ilk 72 saat içindir. AFAD, çantayı hazır ve kolay
        ulaşılır bir yerde tutmayı öneriyor.
      </P>
      <H2>Temel malzemeler</H2>
      <List
        items={[
          "Ailedeki herkese yetecek içme suyu",
          "Çabuk bozulmayan, kalorisi yüksek yiyecekler: konserve, kuru meyve, tahin–pekmez, meyve suyu",
          "İlk yardım çantası ve düzenli kullanılan ilaçlar",
          "Uyku tulumu ya da battaniye, mevsime uygun giysi",
          "Pilli radyo, el feneri ve yedek pil",
          "Düdük, çakı ve küçük makas",
          "Sabun, diş fırçası, ped gibi hijyen malzemeleri",
          "Kâğıt ve kalem",
        ]}
      />
      <H2>Belgeler</H2>
      <P>Aslını değil, fotokopisini su geçirmez bir dosyada saklayın:</P>
      <List
        items={[
          "Kimlik kartı, ehliyet, pasaport",
          "Tapu, ruhsat ve sigorta belgeleri, zorunlu deprem sigortası (DASK) poliçesi",
          "Sağlık kayıtları, varsa evcil hayvanın sağlık karnesi",
          "Aranacak kişilerin telefon numaraları; telefonunuz kapanırsa kâğıttan bakabilirsiniz",
        ]}
      />
      <P>Yanında bir miktar nakit de bulundurun; elektrik kesilince kart geçmeyebilir.</P>
      <H2>Evde bebek, yaşlı ya da engelli varsa</H2>
      <P>
        Çanta, sorumlu olduğunuz herkesin ihtiyacını karşılamalı. Bebek bezi ve maması, yedek gözlük, işitme cihazı pili, reçeteli
        ilaçlar ve evcil hayvan maması listeye eklenebilir.
      </P>
      <H2>Nereye koymalı, ne zaman yenilemeli?</H2>
      <List
        items={[
          "Çıkışa yakın, üzerine eşya devrilmeyecek bir yere koyun. Evdeki herkes yerini bilsin.",
          "Bir çantayı da iş yerinde ve araçta bulundurabilirsiniz.",
          "Altı ayda bir açıp su, yiyecek, ilaç ve pillerin tarihine bakın. Saat ya da mevsim değişimi iyi bir hatırlatıcıdır.",
        ]}
      />
      <P>
        Çanta hazırsa sıradaki adım: <Link className="text-primary hover:underline" href="/rehber/deprem-aninda-ne-yapilmali">deprem anında ne yapılmalı?</Link>
      </P>
    </Article>
  );
}
