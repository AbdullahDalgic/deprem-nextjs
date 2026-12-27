import Link from "next/link";
import NavCards, { INavCard } from "@/components/elements/nav/NavCards";
import Breadcrumb from "@/components/theme/Breadcrumb";
import { PUBLISHER, SITE_URL } from "@/utils/constants";
import { formatTr } from "@/utils/helpers/date";
import { absoluteUrl, generateAssetsUrl, LOGO_URL } from "@/utils/helpers/urls";

export interface ISource {
  title: string;
  url: string;
}

interface IArticle {
  title: string;
  description: string;
  path: string;
  /** Son elden geçirme tarihi (YYYY-AA-GG). */
  updated: string;
  sources: ISource[];
  category?: { title: string; path: string };
  wide?: boolean;
  /** Metnin sonunda önerilen 2-3 sayfa. */
  related?: INavCard[];
  children: React.ReactNode;
}

/** Rehber ve bilgi sayfalarının ortak gövdesi: başlık, tarih, metin, kaynaklar ve Article şeması. */
export default function Article({ title, description, path, updated, sources, category, wide, related, children }: IArticle) {
  const pageUrl = absoluteUrl(path);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    mainEntityOfPage: pageUrl,
    image: generateAssetsUrl("/assets/img/logo/og-default.png"),
    inLanguage: "tr-TR",
    datePublished: "2026-12-25",
    dateModified: updated,
    author: { "@type": "Organization", name: PUBLISHER, url: SITE_URL },
    publisher: { "@type": "Organization", name: PUBLISHER, url: SITE_URL, logo: { "@type": "ImageObject", url: LOGO_URL } },
    citation: sources.map((s) => s.url),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <Breadcrumb
          breadcrumbCategory={category?.title}
          breadcrumbCategoryLink={category?.path}
          breadcrumbPostTitle={title}
          breadcrumbPostUrl={path}
        />
      </div>
      <article className="py-6 md:py-8 bg-white dark:bg-gray-950">
        <div className={`container mx-auto px-4 ${wide ? "max-w-6xl" : "max-w-3xl"}`}>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">{title}</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            Son güncelleme: {formatTr(updated, "D MMMM YYYY")}
          </p>
          {children}
          {related && (
            <section>
              <H2>Bunlara da bakın</H2>
              <NavCards items={related} label="İlgili sayfalar" />
            </section>
          )}
          <section className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-800">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Kaynaklar</h2>
            <ul className="space-y-1 text-sm">
              {sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener" className="text-primary dark:text-primary-400 underline underline-offset-2">{s.title}</a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
              Deprem Wiki resmî bir kurum değildir. Acil durumda 112&apos;yi arayın, AFAD&apos;ın açıklamalarını izleyin. Yanlış
              gördüğünüz bilgiyi <Link href="/iletisim" className="text-primary dark:text-primary-400 underline underline-offset-2">bize yazın</Link>.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}

export const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mt-10 mb-3">{children}</h2>
);

export const P = ({ children }: { children: React.ReactNode }) => (
  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">{children}</p>
);

export const List = ({ items }: { items: React.ReactNode[] }) => (
  <ul className="list-disc pl-5 space-y-2 mb-4 text-gray-700 dark:text-gray-300 leading-relaxed">
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
);
