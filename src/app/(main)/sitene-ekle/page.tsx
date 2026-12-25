import EmbedBuilder from "@/components/elements/embed/EmbedBuilder";
import Breadcrumb from "@/components/theme/Breadcrumb";
import { PROVINCE_OPTIONS } from "@/utils/data/turkeyProvinces";
import SeoData from "@/utils/helpers/seo";

export const generateMetadata = () =>
  SeoData({
    title: "Sitene Son Depremler Kutusu Ekle (Ücretsiz)",
    description: "Haber sitenize, belediye sayfanıza ya da blogunuza ücretsiz son depremler kutusu ekleyin. İl seçin, kodu kopyalayın; liste kendiliğinden güncellenir.",
    url: "/sitene-ekle",
  });

export default function EmbedGuide() {
  return (
    <>
      <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <Breadcrumb breadcrumbPostTitle="Sitene ekle" breadcrumbPostUrl="/sitene-ekle" />
      </div>
      <section className="py-6 md:py-8 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-5xl px-4">
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">Sitene son depremler kutusu ekle</h1>
          <p className="text-gray-700 dark:text-gray-300 mb-8 max-w-2xl">
            Haber siteleri, belediyeler, okullar ve bloglar için ücretsiz. İlinizi seçin, kodu kopyalayıp sayfanıza yapıştırın.
            Liste Kandilli Rasathanesi verisiyle kendiliğinden güncellenir; kutuda reklam ve izleme kodu yoktur.
          </p>
          <EmbedBuilder provinces={PROVINCE_OPTIONS} />
        </div>
      </section>
    </>
  );
}
