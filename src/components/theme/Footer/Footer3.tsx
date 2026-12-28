import Image from "next/image";
import Link from "next/link";
import { EMAIL, SOCIAL } from "@/utils/constants";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import { RiGlobalLine, RiShieldCheckLine, RiFileTextLine, RiContactsLine, RiCodeSSlashLine } from "react-icons/ri";

export interface IFooterProvince {
  slug: string;
  name: string;
}

interface IFooter3 {
  footerClass: string;
  logoWhite: boolean;
  /** Son 30 günde en çok deprem olan iller (sunucuda çekilir); boşsa yalnızca "Tüm iller" görünür. */
  provinces?: IFooterProvince[];
}

const getSocialIcon = (key: string) => {
  const lowerKey = key.toLowerCase();
  if (lowerKey.includes("facebook")) return FaFacebook;
  if (lowerKey.includes("twitter") || lowerKey.includes("x")) return FaTwitter;
  if (lowerKey.includes("instagram")) return FaInstagram;
  if (lowerKey.includes("youtube")) return FaYoutube;
  return RiGlobalLine;
};

const inlineLink =
  "text-primary-400 hover:text-primary-300 dark:text-primary-500 dark:hover:text-primary-400 font-medium transition-colors";

const FOOTER_LINKS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Depremler",
    links: [
      { href: "/depremler", label: "Son depremler" },
      { href: "/depremler/bugun", label: "Bugünkü depremler" },
      { href: "/depremler/hafta", label: "Haftalık özet" },
      { href: "/depremler/ay", label: "Aylık rapor" },
      { href: "/depremler/yil", label: "Yıllık rapor" },
      { href: "/depremler/il", label: "İllere göre depremler" },
      { href: "/fay-hatti-haritasi", label: "Fay hattı haritası" },
      { href: "/haberler", label: "Deprem haberleri" },
      { href: "/haberler/dunya", label: "Dünyadan depremler" },
    ],
  },
  {
    title: "Deprem Wiki",
    links: [
      { href: "/hakkimizda", label: "Hakkımızda" },
      { href: "/apps", label: "Uygulamalar" },
      { href: "/ara", label: "Deprem ara" },
      { href: "/rehber", label: "Deprem rehberi" },
      { href: "/rehber/deprem-aninda-ne-yapilmali", label: "Deprem anında ne yapılmalı?" },
      { href: "/rehber/deprem-cantasi", label: "Deprem çantası" },
      { href: "/sitene-ekle", label: "Sitene ekle" },
    ],
  },
];

export default function Footer3({ footerClass, logoWhite, provinces = [] }: IFooter3) {
  const groups = [
    FOOTER_LINKS[0],
    {
      title: "Hareketli iller",
      links: [
        ...provinces.map((p) => ({ href: `/depremler/il/${p.slug}`, label: p.name })),
        { href: "/depremler/il", label: "Tüm iller" },
      ],
    },
    ...FOOTER_LINKS.slice(1),
  ];

  return (
    <>
      <footer className={`footer-area ${footerClass} bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 border-t border-gray-800 dark:border-gray-800`}>
        <div className="container mx-auto max-w-6xl px-4 py-12 md:py-16">
          {/* Logo and Social Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 pb-12 border-b border-gray-800 dark:border-gray-800">
            {/* Logo */}
            <div className="flex justify-center md:justify-start">
              <Link
                href="/"
                className={logoWhite ? "logo-dark" : "logo-light"}
                title="home"
              >
                <div className="flex items-center gap-3">
                  {/* <Image
                    src={`/assets/img/logo/${
                      logoWhite ? "logo" : "w_logo"
                    }.png`}
                    alt="Logo"
                    width={50}
                    height={50}
                    priority={false}
                    className="w-auto"
                  /> */}
                  {/* Alt bilgi zemini her zaman koyu: beyaz harfli logo. */}
                  <img
                    src="/assets/img/logo/w_logo.svg"
                    alt="Deprem Wiki logosu"
                    width={63}
                    height={36}
                    className="h-9 w-auto"
                  />
                  <span className="text-white text-xl md:text-2xl font-bold">
                    Deprem Wiki - Türkiye
                  </span>
                </div>
              </Link>
            </div>

            {/* Social Links */}
            <div className="flex justify-center md:justify-end items-center">
              <div className="flex items-center gap-4">
                {Object.entries(SOCIAL).map(([key, value], i) => {
                  const Icon = getSocialIcon(key);
                  return (
                    <Link
                      key={i}
                      href={value}
                      target="_blank"
                      rel="noreferrer nofollow"
                      aria-label={key}
                      className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-800 dark:bg-gray-800 border border-gray-700 dark:border-gray-700 text-gray-300 dark:text-gray-400 hover:bg-primary hover:border-primary hover:text-white transition-all duration-200"
                    >
                      <Icon className="w-5 h-5" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Açıklama ve bağlantılar */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
            <div className="md:col-span-5 flex flex-col gap-4 text-sm text-gray-300 dark:text-gray-400 leading-relaxed">
              <p>
                Deprem Wiki, Türkiye ve çevresindeki depremleri Kandilli
                Rasathanesi verisiyle dakika dakika takip eden ücretsiz bir
                deprem bilgi servisidir. Kaydedilen her deprem sitede
                yayınlanır; büyük depremler{" "}
                <Link href="/apps" className={inlineLink}>
                  mobil uygulama ve tarayıcı eklentisiyle
                </Link>{" "}
                anlık bildirim olarak gönderilir, sosyal medya hesaplarımızda
                paylaşılır.
              </p>
              <p>
                Deprem Wiki resmî bir kurum değildir; resmî açıklamalar için
                AFAD ve Kandilli Rasathanesi&apos;ni takip edin. Görüş ve
                önerileriniz için{" "}
                <Link href="/iletisim" className={inlineLink}>
                  iletişim
                </Link>{" "}
                sayfasından ya da{" "}
                <a href={`mailto:${EMAIL}`} className={inlineLink}>
                  {EMAIL}
                </a>{" "}
                adresinden bize yazabilirsiniz.
              </p>
            </div>

            <nav aria-label="Alt menü" className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              {groups.map((group) => (
                <div key={group.title}>
                  <p className="text-sm font-semibold text-white mb-3">{group.title}</p>
                  <ul className="space-y-2">
                    {group.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>

          {/* Copyright */}
          <div className="pt-8 border-t border-gray-800 dark:border-gray-800">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Copyright Text */}
              <div className="flex justify-center md:justify-start">
                <p className="text-sm text-gray-400 dark:text-gray-500">
                  © {new Date().getFullYear()}{" "}
                  <Link href="https://deprem.wiki" className="text-primary-400 hover:text-primary-300 dark:text-primary-500 dark:hover:text-primary-400 font-medium transition-colors">
                    deprem.wiki
                  </Link>{" "}
                  - Tüm Hakları Saklıdır.
                </p>
              </div>

              {/* Footer Menu */}
              <div className="flex justify-center md:justify-end">
                <nav className="flex flex-wrap items-center justify-center md:justify-end gap-1.5 sm:gap-2 md:gap-3">
                  <Link
                    href="/sayfalar/gizlilik-politikasi"
                    className="group relative px-2 sm:px-3 md:px-4 py-1.5 md:py-2 rounded-lg bg-gray-800/50 dark:bg-gray-800/30 border border-gray-700/50 dark:border-gray-700/30 text-xs sm:text-sm text-gray-300 dark:text-gray-400 hover:text-white hover:bg-primary/20 hover:border-primary/50 dark:hover:bg-primary/10 dark:hover:border-primary/40 transition-all duration-200 flex items-center gap-1 sm:gap-2 whitespace-nowrap"
                  >
                    <RiShieldCheckLine className="w-3.5 h-3.5 sm:w-4 sm:h-4 opacity-70 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                    <span className="font-medium hidden sm:inline">Gizlilik Politikası</span>
                    <span className="font-medium sm:hidden">Gizlilik</span>
                    <span className="absolute inset-0 rounded-lg bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity -z-10 blur-sm"></span>
                  </Link>
                  <Link
                    href="/sayfalar/kullanim-kosullari"
                    className="group relative px-2 sm:px-3 md:px-4 py-1.5 md:py-2 rounded-lg bg-gray-800/50 dark:bg-gray-800/30 border border-gray-700/50 dark:border-gray-700/30 text-xs sm:text-sm text-gray-300 dark:text-gray-400 hover:text-white hover:bg-primary/20 hover:border-primary/50 dark:hover:bg-primary/10 dark:hover:border-primary/40 transition-all duration-200 flex items-center gap-1 sm:gap-2 whitespace-nowrap"
                  >
                    <RiFileTextLine className="w-3.5 h-3.5 sm:w-4 sm:h-4 opacity-70 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                    <span className="font-medium hidden sm:inline">Kullanım Koşulları</span>
                    <span className="font-medium sm:hidden">Koşullar</span>
                    <span className="absolute inset-0 rounded-lg bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity -z-10 blur-sm"></span>
                  </Link>
                  <Link
                    href="/iletisim"
                    className="group relative px-2 sm:px-3 md:px-4 py-1.5 md:py-2 rounded-lg bg-gray-800/50 dark:bg-gray-800/30 border border-gray-700/50 dark:border-gray-700/30 text-xs sm:text-sm text-gray-300 dark:text-gray-400 hover:text-white hover:bg-primary/20 hover:border-primary/50 dark:hover:bg-primary/10 dark:hover:border-primary/40 transition-all duration-200 flex items-center gap-1 sm:gap-2 whitespace-nowrap"
                  >
                    <RiContactsLine className="w-3.5 h-3.5 sm:w-4 sm:h-4 opacity-70 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                    <span className="font-medium">İletişim</span>
                    <span className="absolute inset-0 rounded-lg bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity -z-10 blur-sm"></span>
                  </Link>
                  <Link
                    href="/gelistiriciler"
                    className="group relative px-2 sm:px-3 md:px-4 py-1.5 md:py-2 rounded-lg bg-gray-800/50 dark:bg-gray-800/30 border border-gray-700/50 dark:border-gray-700/30 text-xs sm:text-sm text-gray-300 dark:text-gray-400 hover:text-white hover:bg-primary/20 hover:border-primary/50 dark:hover:bg-primary/10 dark:hover:border-primary/40 transition-all duration-200 flex items-center gap-1 sm:gap-2 whitespace-nowrap"
                  >
                    <RiCodeSSlashLine className="w-3.5 h-3.5 sm:w-4 sm:h-4 opacity-70 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                    <span className="font-medium hidden sm:inline">Geliştiriciler</span>
                    <span className="font-medium sm:hidden">Dev</span>
                    <span className="absolute inset-0 rounded-lg bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity -z-10 blur-sm"></span>
                  </Link>
                </nav>
              </div>
            </div>

            {/* Developer Credit */}
            <div className="text-center pt-6 border-t border-gray-800 dark:border-gray-800">
              <p className="text-xs text-gray-500 dark:text-gray-600">
                Bu uygulama{" "}
                <Link
                  href={"https://timuron.com"}
                  target="_blank"
                  title="Timuron.com"
                  rel="dofollow"
                  className="text-gray-400 dark:text-gray-500 hover:text-primary-400 dark:hover:text-primary-500 transition-colors font-medium"
                >
                  Timuron.com
                </Link>{" "}
                tarafından hazırlandı.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
