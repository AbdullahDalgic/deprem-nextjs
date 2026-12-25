import Link from "next/link";
import Breadcrumb from "@/components/theme/Breadcrumb";
import SeoData from "@/utils/helpers/seo";

export const generateMetadata = () =>
  SeoData({
    title: "Deprem Rehberi: Öncesi, Anı ve Sonrası",
    description: "Deprem çantasında neler olmalı, deprem anında ne yapılmalı, büyüklük ile şiddet arasındaki fark nedir? Kaynaklı ve kısa rehberler.",
    url: "/rehber",
  });

const GUIDES = [
  ["/rehber/deprem-aninda-ne-yapilmali", "Deprem anında ne yapılmalı?", "Evde, dışarıda ve araçta yapılacaklar; sarsıntı bittikten sonraki ilk adımlar."],
  ["/rehber/deprem-cantasi", "Deprem çantasında neler olmalı?", "AFAD'ın önerdiği malzemeler ve ilk 72 saat için kontrol listesi."],
  ["/rehber/buyukluk-ve-siddet-farki", "Büyüklük ve şiddet farkı", "7,0 ile 6,0 arasında ne kadar fark var? Aynı deprem neden her yerde farklı hissedilir?"],
  ["/fay-hatti-haritasi", "Türkiye fay hattı haritası", "Başlıca fay zonları, hangi ilden geçtikleri ve son depremler."],
];

export default function Guides() {
  return (
    <>
      <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <Breadcrumb breadcrumbPostTitle="Deprem rehberi" breadcrumbPostUrl="/rehber" />
      </div>
      <section className="py-6 md:py-8 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-3xl px-4">
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">Deprem rehberi</h1>
          <ul className="divide-y divide-gray-200 dark:divide-gray-800 border-y border-gray-200 dark:border-gray-800">
            {GUIDES.map(([href, title, text]) => (
              <li key={href}>
                <Link href={href} className="block py-4 group">
                  <span className="block text-lg font-bold text-gray-900 dark:text-white group-hover:text-primary">{title}</span>
                  <span className="block text-gray-600 dark:text-gray-400">{text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
