import API from "@/utils/api/apiConfig";
import EarthquakeTable from "@/components/elements/EarthquakeTable";
import RegionPicker from "@/components/elements/province/RegionPicker";
import { PROVINCE_OPTIONS } from "@/utils/data/turkeyProvinces";
import ActionLink from "@/components/elements/nav/ActionLink";
import { PAGES } from "@/components/elements/nav/pages";
import SectionTitle from "@/components/elements/SectionTitle";
import Breadcrumb from "@/components/theme/Breadcrumb";
import { SITE_URL } from "@/utils/constants";
import SeoData from "@/utils/helpers/seo";
import { IEarthquake } from "@/utils/interfaces/earthquakes";
import { unstable_noStore as noStore } from "next/cache";

export async function generateMetadata() {
  return SeoData({
    title: "Deprem Listesi: Türkiye'de Kaydedilen Son 100 Deprem",
    description: "Türkiye'deki son depremler, deprem listesi ve detaylı deprem bilgileri. Güncel deprem verilerine buradan ulaşabilirsiniz.",
    url: `${SITE_URL}/depremler`,
  });
}

export default async function Earthquakes() {
  noStore();
  const { data } = await API.get("/earthquakes");
  const earthquakes: IEarthquake[] = data || [];

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            Deprem verileri yüklenirken bir sorun oluştu.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <Breadcrumb
          breadcrumbPostTitle="Depremler"
          breadcrumbPostUrl={`${SITE_URL}/depremler`}
        />
      </div>

      <section className="py-6 md:py-8 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-6xl px-4">
          <SectionTitle as="h1" title="Deprem Listesi" />
          {/* Tek satır: listeyi aşağı itmesin; dar ekranda yana kayar. */}
          <nav aria-label="Deprem özetleri" className="-mx-1 flex gap-2 overflow-x-auto p-1 [scrollbar-width:none]">
            <ActionLink href={PAGES.today.href} icon={PAGES.today.icon}>Bugün</ActionLink>
            <ActionLink href={PAGES.week.href} icon={PAGES.week.icon}>Haftalık özet</ActionLink>
            <ActionLink href={PAGES.month.href} icon={PAGES.month.icon}>Aylık rapor</ActionLink>
            <ActionLink href={PAGES.provinces.href} icon={PAGES.provinces.icon}>İllere göre</ActionLink>
          </nav>

          <div className="mt-6">
            <RegionPicker provinces={PROVINCE_OPTIONS} />
          </div>

          <div className="mt-6">
            <EarthquakeTable earthquakes={earthquakes} pagination={true} />
          </div>
        </div>
      </section>
    </>
  );
}
