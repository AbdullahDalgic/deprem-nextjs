import Link from "next/link";
import Breadcrumb from "@/components/theme/Breadcrumb";
import SeoData from "@/utils/helpers/seo";
import {
  APP_NAME,
  AUTHOR,
  EMAIL,
  LOGO,
  SITE_URL,
  SOCIAL,
} from "@/utils/constants";
import CustomLink from "@/components/elements/CustomLink";
import {
  RiEarthquakeLine,
  RiShieldCheckLine,
  RiDatabase2Line,
  RiFlashlightLine,
  RiGiftLine,
} from "react-icons/ri";
import { FaInstagram, FaFacebook, FaTwitter, FaYoutube } from "react-icons/fa";

const DESCRIPTION =
  "Deprem Wiki, Türkiye ve çevresindeki depremleri Kandilli Rasathanesi verisiyle dakika dakika takip eden ücretsiz bir deprem bilgi servisidir. Web sitesi, mobil uygulama, tarayıcı eklentisi ve sosyal medya üzerinden yayın yapar.";

export const generateMetadata = async () => {
  return SeoData({
    title: "Hakkımızda - Deprem Wiki",
    url: `${SITE_URL}/hakkimizda`,
    description: DESCRIPTION,
  });
};

const p = "text-base md:text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6";
const h2 = "text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4";
const a = "text-primary hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors";

const OFFERS = [
  {
    href: "/depremler",
    title: "Son depremler",
    text: "Kandilli'nin kaydettiği her deprem; büyüklük, derinlik, konum ve harita ile.",
  },
  {
    href: "/depremler/il",
    title: "İllere göre depremler",
    text: "81 ilin son depremleri, son 30 günün haritası ve il bazında özet.",
  },
  {
    href: "/depremler/bugun",
    title: "Günlük ve haftalık rapor",
    text: "Bugün ve geçmiş her gün için deprem sayıları, en büyük depremler, saat saat dağılım.",
  },
  {
    href: "/haberler",
    title: "Deprem haberleri",
    text: "Büyük depremler ve olağandışı deprem hareketliliği için kısa, veriye dayalı haberler.",
  },
  {
    href: "/apps",
    title: "Anlık bildirim",
    text: "Mobil uygulama (iOS, Android) ve tarayıcı eklentisiyle büyük depremlerden anında haberdar olun.",
  },
];

const PRINCIPLES = [
  {
    icon: RiShieldCheckLine,
    title: "Önce doğruluk",
    text: "Yanlış ya da yinelenen bir deprem yayınlamak, geç yayınlamaktan daha kötüdür. Metinlerde yalnızca veriden çıkan bilgi yer alır.",
  },
  {
    icon: RiDatabase2Line,
    title: "Tek kaynak",
    text: "Deprem verisi yalnızca Kandilli Rasathanesi'nden alınır; farklı kaynakların rakamları karıştırılmaz.",
  },
  {
    icon: RiFlashlightLine,
    title: "Hız",
    text: "Yeni deprem Kandilli listesinde göründükten kısa süre sonra sitede ve bildirimlerde yer alır.",
  },
  {
    icon: RiGiftLine,
    title: "Ücretsiz",
    text: "Site, uygulama ve eklenti herkese açık ve ücretsizdir; üyelik gerekmez.",
  },
];

export default function About() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${SITE_URL}/hakkimizda`,
    name: "Deprem Wiki hakkında",
    description: DESCRIPTION,
    inLanguage: "tr-TR",
    about: {
      "@type": "Organization",
      name: APP_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}${LOGO.icon}`,
      email: EMAIL,
      founder: {
        "@type": "Person",
        name: AUTHOR,
        url: "https://abdullahdalgic.com.tr",
      },
      sameAs: Object.values(SOCIAL),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <Breadcrumb breadcrumbPostTitle="Hakkımızda" breadcrumbPostUrl="/hakkimizda" />
      </div>

      <section className="py-8 md:py-12 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 dark:bg-primary/20 mb-6">
              <RiEarthquakeLine className="text-4xl text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Hakkımızda
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Türkiye ve çevresindeki depremleri dakika dakika takip eden ücretsiz bir deprem bilgi servisi
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <article className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="px-6 md:px-8 py-8 md:py-10">
                <p className={p}>
                  <strong className="text-gray-900 dark:text-white">Deprem Wiki</strong>, Kandilli
                  Rasathanesi&apos;nin kaydettiği depremleri dakika dakika takip eder ve
                  olabildiğince hızlı yayınlar. Kaydedilen her deprem sitede yer alır; büyük
                  depremler mobil uygulama ve tarayıcı eklentisiyle anlık bildirim olarak
                  gönderilir,{" "}
                  <CustomLink title="Instagram" href={SOCIAL.instagram} target="_blank" className={a} />,{" "}
                  <CustomLink title="Facebook" href={SOCIAL.facebook} target="_blank" className={a} /> ve{" "}
                  <CustomLink title="X (Twitter)" href={SOCIAL.twitter} target="_blank" className={a} />{" "}
                  hesaplarımızda paylaşılır. Videolarımız{" "}
                  <CustomLink title="YouTube" href={SOCIAL.youtube} target="_blank" className={a} />{" "}
                  kanalımızda.
                </p>

                <h2 className={h2}>Nasıl başladı?</h2>
                <p className={p}>
                  İlk yayınını <strong className="text-gray-900 dark:text-white">Temmuz 2023</strong>&apos;te
                  yapan Deprem Wiki, Hatay&apos;da depremden etkilenen bir depremzede olan
                  yazılımcı{" "}
                  <CustomLink href="https://abdullahdalgic.com.tr" target="_blank" doFollow={true} className={a}>
                    Abdullah Dalgıç
                  </CustomLink>{" "}
                  tarafından bir sosyal sorumluluk projesi olarak hayata geçirildi. Amaç, deprem
                  olduğunda herkesin doğru bilgiye hızlı ve ücretsiz ulaşabilmesi.
                </p>

                <h2 className={h2}>Neler sunuyoruz?</h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                  {OFFERS.map((o) => (
                    <li key={o.href}>
                      <Link
                        href={o.href}
                        className="block h-full p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-primary transition-colors"
                      >
                        <span className="block font-semibold text-gray-900 dark:text-white mb-1">{o.title}</span>
                        <span className="block text-sm text-gray-600 dark:text-gray-400">{o.text}</span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <h2 className={h2}>Veri ve doğruluk</h2>
                <p className={p}>
                  Deprem verisinin tek kaynağı Kandilli Rasathanesi&apos;dir. AFAD ve Kandilli aynı
                  depremi farklı büyüklük, saat ve konumla açıklayabildiği için iki kaynağın
                  rakamlarını karıştırmıyoruz. Büyüklük ve konum Kandilli&apos;nin ilk
                  çözümüdür; kurum sonradan güncelleyebilir.
                </p>
                <p className={p}>
                  Deprem sayfaları ve kısa deprem haberleri otomatik olarak üretilir ve yalnızca
                  veriden çıkan bilgiyi içerir; tahmin ya da yorum yapılmaz. Olağandışı deprem
                  hareketliliği haberleri ve günlük/haftalık özetler, yayından önce bir editör
                  tarafından onaylanır.
                </p>
                <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 leading-relaxed p-4 rounded-lg bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700">
                  Deprem Wiki resmî bir kurum değildir. Resmî açıklamalar ve afet anında
                  yapılacaklar için <strong className="text-gray-900 dark:text-white">AFAD</strong> ve{" "}
                  <strong className="text-gray-900 dark:text-white">Kandilli Rasathanesi</strong>&apos;ni
                  takip edin.
                </p>

                <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
                  <h2 className={h2}>İlkelerimiz</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {PRINCIPLES.map(({ icon: Icon, title, text }) => (
                      <div
                        key={title}
                        className="flex items-start gap-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-700"
                      >
                        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
                          <Icon className="text-xl text-primary" />
                        </div>
                        <div>
                          <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1">{title}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
                  <h2 className={h2}>İletişim ve takip</h2>
                  <p className={p}>
                    Hata bildirimi, öneri ya da iş birliği için{" "}
                    <Link href="/iletisim" className={a}>
                      iletişim
                    </Link>{" "}
                    sayfasından veya{" "}
                    <a href={`mailto:${EMAIL}`} className={a}>
                      {EMAIL}
                    </a>{" "}
                    adresinden bize yazabilirsiniz.
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={SOCIAL.instagram}
                      target="_blank"
                      rel="noreferrer nofollow"
                      className="flex items-center gap-3 px-5 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all duration-200"
                    >
                      <FaInstagram className="text-xl" />
                      <span>Instagram</span>
                    </a>
                    <a
                      href={SOCIAL.facebook}
                      target="_blank"
                      rel="noreferrer nofollow"
                      className="flex items-center gap-3 px-5 py-3 bg-blue-600 text-white rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all duration-200"
                    >
                      <FaFacebook className="text-xl" />
                      <span>Facebook</span>
                    </a>
                    <a
                      href={SOCIAL.twitter}
                      target="_blank"
                      rel="noreferrer nofollow"
                      className="flex items-center gap-3 px-5 py-3 bg-gray-900 dark:bg-gray-700 text-white rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all duration-200"
                    >
                      <FaTwitter className="text-xl" />
                      <span>X (Twitter)</span>
                    </a>
                    <a
                      href={SOCIAL.youtube}
                      target="_blank"
                      rel="noreferrer nofollow"
                      className="flex items-center gap-3 px-5 py-3 bg-red-600 text-white rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all duration-200"
                    >
                      <FaYoutube className="text-xl" />
                      <span>YouTube</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
