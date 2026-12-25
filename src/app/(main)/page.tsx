import React from "react";
import API from "@/utils/api/apiConfig";
import SectionTitle from "@/components/elements/SectionTitle";
import EarthquakeTable from "@/components/elements/EarthquakeTable";
import HeroStats from "@/components/elements/HeroStats";
import Link from "next/link";
import BoxItem from "@/components/elements/news/BoxItem";
import SeoData from "@/utils/helpers/seo";
import { IEarthquake } from "@/utils/interfaces/earthquakes";
import { INews } from "@/utils/interfaces/news";
import { unstable_noStore as noStore } from "next/cache";
import { generateProvinceLink } from "@/utils/helpers/urls";
import { fetchMapQuakes } from "@/utils/api/fetchMapQuakes";
import QuakeMap from "@/components/elements/map/QuakeMap";

export function generateMetadata() {
  return SeoData({
    title: "Son Depremler: Türkiye Deprem Listesi ve Haritası",
    description:
      "Az önce deprem mi oldu? Türkiye ve çevresindeki son depremlerin yeri, büyüklüğü, derinliği ve saati. Kandilli Rasathanesi verisiyle dakika dakika güncellenir.",
  });
}

/** En çok aranan büyük iller ve depremi sık iller; ana sayfadan doğrudan bağlantı alır. */
const PROVINCE_LINKS = [
  ["istanbul", "İstanbul"], ["ankara", "Ankara"], ["izmir", "İzmir"], ["bursa", "Bursa"],
  ["antalya", "Antalya"], ["adana", "Adana"], ["konya", "Konya"], ["gaziantep", "Gaziantep"],
  ["sanliurfa", "Şanlıurfa"], ["kocaeli", "Kocaeli"], ["diyarbakir", "Diyarbakır"], ["hatay", "Hatay"],
  ["manisa", "Manisa"], ["balikesir", "Balıkesir"], ["kahramanmaras", "Kahramanmaraş"], ["malatya", "Malatya"],
  ["van", "Van"], ["mugla", "Muğla"], ["eskisehir", "Eskişehir"], ["sakarya", "Sakarya"],
  ["tekirdag", "Tekirdağ"], ["canakkale", "Çanakkale"], ["duzce", "Düzce"], ["elazig", "Elazığ"],
];

export default async function Home() {
  noStore();
  const [{ data }, mapQuakes] = await Promise.all([API.get("/news_home"), fetchMapQuakes()]);
  const last_earthquakes: IEarthquake[] = data?.last_earthquakes || [];
  const news: INews[] = data?.news || [];

  return (
    <>
      {/* Liste ilk ekranda görünsün diye başlık alanı kısa tutulur; büyük görsel ve animasyon yok. */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-900 dark:from-primary-800 dark:to-gray-950">
        <div className="container mx-auto max-w-6xl px-4 py-5 md:py-8 md:flex md:items-center md:justify-between md:gap-8">
          <div className="mb-4 md:mb-0">
            <h1 className="text-2xl md:text-4xl font-bold text-white mb-1 md:mb-2">
              Son Depremler
            </h1>
            <p className="text-sm md:text-base text-white/90">
              Türkiye ve çevresi, Kandilli Rasathanesi verisiyle dakika dakika.
            </p>
          </div>
          <HeroStats earthquakes={last_earthquakes} last24h={data?.last_24h ?? null} />
        </div>
      </section>

      {/* Son Depremler Section */}
      <section className="py-4 md:py-8 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-6xl px-4">
          <EarthquakeTable earthquakes={last_earthquakes} pagination={false} />
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-sm font-semibold">
            <Link href="/depremler" className="text-primary hover:underline">Tüm deprem listesi</Link>
            <Link href="/depremler/bugun" className="text-primary hover:underline">Bugün deprem oldu mu?</Link>
            <Link href="/depremler/hafta" className="text-primary hover:underline">Haftalık özet</Link>
            <Link href="/depremler/ay" prefetch={false} className="text-primary hover:underline">Aylık rapor</Link>
          </div>
        </div>
      </section>

      {/* Harita */}
      <section className="pb-10 md:pb-12 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-6xl px-4">
          <SectionTitle title="Deprem haritası" link="/fay-hatti-haritasi" linkText="Fay hattı haritası" />
          <QuakeMap earthquakes={mapQuakes} caption={`Son ${mapQuakes.length} depremin merkez üssü.`} />
        </div>
      </section>

      {/* İllere göre */}
      <section className="pb-10 md:pb-12 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-6xl px-4">
          <SectionTitle title="İllere göre depremler" link="/depremler/il" linkText="81 ilin haritası" />
          <ul className="flex flex-wrap gap-2">
            {PROVINCE_LINKS.map(([slug, name]) => (
              <li key={slug}>
                <Link
                  href={generateProvinceLink(slug)}
                  prefetch={false}
                  className="inline-block px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700 text-sm text-gray-700 dark:text-gray-300 hover:border-primary hover:text-primary transition-colors"
                >
                  {name} deprem
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Son Deprem Haberleri Section */}
      <section className="py-12 md:py-16 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto max-w-6xl px-4">
          <SectionTitle
            title="Son Deprem Haberleri"
            link="/haberler"
            linkText="Tüm Haberler"
          />

          {news && news.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                {news.map((item, i) => (
                  <BoxItem key={i} news={item} index={i} lazy />
                ))}
              </div>
              <div className="text-center mt-12">
                <Link
                  href="/haberler"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-xl hover:bg-primary-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  <span>Tüm Haberleri Gör</span>
                  <i className="far fa-arrow-right" />
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                Henüz haber bulunmamaktadır.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-primary-600 to-primary-700 dark:from-primary-800 dark:to-primary-900">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Deprem Bilgilerine Anında Erişin
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Mobil uygulamalarımız ve tarayıcı uzantılarımızla deprem bilgilerini her zaman yanınızda taşıyın
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/apps"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-700 rounded-xl hover:bg-gray-100 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <i className="fas fa-mobile-alt" />
              <span>Uygulamaları İncele</span>
            </Link>
            <Link
              href="/depremler"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-800 text-white rounded-xl hover:bg-primary-900 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <i className="fas fa-list" />
              <span>Deprem Listesi</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
