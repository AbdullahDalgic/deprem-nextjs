import Breadcrumb from "@/components/theme/Breadcrumb";
import { EMAIL, SITE_URL } from "@/utils/constants";
import SeoData from "@/utils/helpers/seo";
import { RiShieldCheckLine, RiCalendarLine } from "react-icons/ri";

export const generateMetadata = async () => {
  return SeoData({
    title: "Gizlilik Politikası - Deprem Wiki",
    description: "Deprem Wiki gizlilik politikası. Kişisel verilerinizin nasıl toplandığı, kullanıldığı ve korunduğu hakkında bilgi.",
    url: `${SITE_URL}/sayfalar/gizlilik-politikasi`,
  });
};

const EMAIL_LINK = (
  <a href={`mailto:${EMAIL}`} className="text-primary font-medium underline">
    {EMAIL}
  </a>
);

export default function PrivacyPolicy() {
  return (
    <>
      <div className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <Breadcrumb
          breadcrumbCategory="Sayfalar"
          breadcrumbCategoryLink="/sayfalar"
          breadcrumbPostTitle="Gizlilik Politikası"
          breadcrumbPostUrl="/sayfalar/gizlilik-politikasi"
        />
      </div>

      <section className="py-8 md:py-12 bg-white dark:bg-gray-950">
        <div className="container mx-auto max-w-4xl px-4">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 dark:bg-primary/20 mb-6">
              <RiShieldCheckLine className="text-4xl text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Gizlilik Politikası
            </h1>
            <div className="flex items-center justify-center gap-2 text-gray-600 dark:text-gray-400">
              <RiCalendarLine className="text-lg" />
              <span className="font-medium">Son güncelleme: 25 Aralık 2026</span>
            </div>
          </div>

          {/* Content */}
          <article className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="px-6 md:px-8 py-8 md:py-10">
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
                  Bu politika; deprem.wiki web sitesini, Deprem Wiki mobil uygulamasını (Android ve iOS) ve tarayıcı eklentimizi kullandığınızda hangi verilerin toplandığını, neden toplandığını ve kimlerle paylaşıldığını açıklar. Hizmetlerimizi kullanmak için üyelik gerekmez; adınızı, telefon numaranızı veya e-posta adresinizi istemeyiz. Kanal yöneticilerinin verdiği Google izinlerini <a href="#youtube" className="text-primary underline">YouTube bölümünde</a> açıklıyoruz.
                </p>

                <div className="space-y-8">
                  <section>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                      1. Toplanan Veriler
                    </h2>
                    <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                      <strong className="text-gray-900 dark:text-white">Mobil uygulama ve tarayıcı eklentisi</strong>, deprem bildirimi gönderebilmek için şunları kaydeder:
                    </p>
                    <ul className="space-y-3 text-base text-gray-700 dark:text-gray-300 ml-6 mb-4">
                      <li className="list-disc">
                        <strong className="text-gray-900 dark:text-white">Bildirim kimliği:</strong> Cihazınıza bildirim göndermeye yarayan, Google Firebase tarafından üretilen anahtar.
                      </li>
                      <li className="list-disc">
                        <strong className="text-gray-900 dark:text-white">Bildirim tercihiniz:</strong> Mobil uygulamada seçtiğiniz iller ve büyüklük. Seçim yapmazsanız kaydedilmez.
                      </li>
                      <li className="list-disc">
                        <strong className="text-gray-900 dark:text-white">Cihaz bilgileri:</strong> Marka, model, işletim sistemi ve sürümü, uygulama sürümü, dil ve saat dilimi. Eklentide tarayıcı bilgisi.
                      </li>
                      <li className="list-disc">
                        <strong className="text-gray-900 dark:text-white">IP adresi ve yaklaşık konum:</strong> IP adresinizden tahmin edilen ülke ve şehir. GPS konumunuzu istemeyiz ve almayız.
                      </li>
                    </ul>
                    <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                      <strong className="text-gray-900 dark:text-white">Web sitesi</strong> ziyaretlerinde şunlar kaydedilir:
                    </p>
                    <ul className="space-y-3 text-base text-gray-700 dark:text-gray-300 ml-6 mb-4">
                      <li className="list-disc">
                        IP adresi ve bundan tahmin edilen ülke ve şehir
                      </li>
                      <li className="list-disc">
                        Tarayıcı, işletim sistemi ve cihaz türü; siteye hangi sayfadan geldiğiniz
                      </li>
                      <li className="list-disc">
                        Çerezler ve benzeri teknolojilerle toplanan kullanım verileri (bkz. 5. bölüm)
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                      2. Verilerin Kullanım Amaçları
                    </h2>
                    <ul className="space-y-3 text-base text-gray-700 dark:text-gray-300 ml-6 mb-4">
                      <li className="list-disc">
                        Deprem bildirimlerini cihazınıza ulaştırmak
                      </li>
                      <li className="list-disc">
                        Hizmetin çalışmasını sağlamak, hataları gidermek ve kötüye kullanımı önlemek
                      </li>
                      <li className="list-disc">
                        Kaç kişinin, hangi cihaz ve sürümlerle hizmeti kullandığını anlamak
                      </li>
                      <li className="list-disc">
                        Ücretsiz hizmeti sürdürebilmek için reklam göstermek
                      </li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                      3. Reklamlar
                    </h2>
                    <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                      Hizmetimiz ücretsizdir ve reklamla desteklenir. Reklamlar mobil uygulamada <strong className="text-gray-900 dark:text-white">Google AdMob</strong>, web sitesinde <strong className="text-gray-900 dark:text-white">Google AdSense</strong> tarafından sunulur.
                    </p>
                    <ul className="space-y-3 text-base text-gray-700 dark:text-gray-300 ml-6 mb-4">
                      <li className="list-disc">
                        <strong className="text-gray-900 dark:text-white">Mobil uygulama:</strong> Google'dan kişiselleştirilmemiş reklam isteriz. Google yine de reklamı göstermek, ölçmek ve sahteciliği önlemek için IP adresi, yaklaşık konum, cihaz veya reklam kimliği, reklamlarla etkileşim ve teşhis verilerini işleyebilir. iOS'ta uygulamalar arası takip izni istemeyiz.
                      </li>
                      <li className="list-disc">
                        <strong className="text-gray-900 dark:text-white">Web sitesi:</strong> Google dahil üçüncü taraf satıcılar, bu siteye ve diğer sitelere önceki ziyaretlerinize göre reklam göstermek için çerez kullanabilir.
                      </li>
                      <li className="list-disc">
                        <strong className="text-gray-900 dark:text-white">Tercihleriniz:</strong> Kişiselleştirilmiş reklamları <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-primary font-medium underline">Google Reklam Ayarları</a> sayfasından kapatabilirsiniz. Android'de reklam kimliğinizi cihaz ayarlarından silebilirsiniz. Onay gereken ülkelerde seçiminizi uygulamadaki Ayarlar bölümünden değiştirebilirsiniz.
                      </li>
                    </ul>
                    <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                      Google'ın bu verileri nasıl kullandığını <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-primary font-medium underline">Google'ın iş ortağı siteler sayfasında</a> okuyabilirsiniz.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                      4. Verilerin Paylaşıldığı Hizmetler
                    </h2>
                    <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                      Verilerinizi satmayız. Hizmeti sunabilmek için aşağıdaki sağlayıcıları kullanırız; bu sağlayıcılar verileri kendi politikalarına göre ve yurt dışındaki sunucularda işleyebilir:
                    </p>
                    <ul className="space-y-3 text-base text-gray-700 dark:text-gray-300 ml-6 mb-4">
                      <li className="list-disc">
                        <strong className="text-gray-900 dark:text-white">Google Firebase:</strong> bildirimlerin gönderilmesi
                      </li>
                      <li className="list-disc">
                        <strong className="text-gray-900 dark:text-white">Google AdMob ve AdSense:</strong> reklam gösterimi
                      </li>
                      <li className="list-disc">
                        <strong className="text-gray-900 dark:text-white">Google Analytics:</strong> web sitesi kullanım istatistikleri
                      </li>
                      <li className="list-disc">
                        <strong className="text-gray-900 dark:text-white">Meta (Facebook) Pixel:</strong> web sitesi ziyaretlerinin ve tanıtımların ölçülmesi
                      </li>
                      <li className="list-disc">
                        <strong className="text-gray-900 dark:text-white">ipinfo.io</strong> (mobil uygulama) ve <strong className="text-gray-900 dark:text-white">ipapi.co</strong> (eklenti): IP adresinden ülke ve şehir tahmini
                      </li>
                    </ul>
                    <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                      Bunların dışında verileriniz yalnızca yasal bir zorunluluk olduğunda yetkili kurumlarla paylaşılır.
                    </p>
                  </section>

                  <section id="youtube" className="scroll-mt-24 space-y-4 text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                      4.1. Deprem Wiki YouTube kanalı ve Google izinleri
                    </h2>
                    <p>
                      Deprem Wiki, deprem bültenlerini @depremwiki kanalına yüklemek için YouTube API Hizmetlerini kullanır.
                      Yalnızca kanal yöneticisi Google hesabını bağlar. Deprem haberlerini takip eden ziyaretçilerden Google hesabına erişim izni istemeyiz.
                    </p>
                    <p>
                      <strong>Hangi verilere erişiyoruz?</strong> Salt okunur erişim izniyle (youtube.readonly) kanal kimliğini kontrol ederek doğru kanala bağlandığımızı doğrular, yüklediğimiz videoların işlenme ve görünürlük durumunu sorgularız.
                      Video yükleme izniyle (youtube.upload) yöneticinin YouTube için onayladığı videoyu başlığı, açıklaması, kategorisi ve görünürlük ayarıyla Google’a göndeririz.
                    </p>
                    <p>
                      <strong>Kimlerle paylaşıyoruz?</strong> Yöneticiye Telegram üzerinden video önizlemesini ve açıklamasını, yükleme sonrasında da YouTube bağlantısını ve işlem sonucunu iletiriz.
                      Google erişim ve yenileme anahtarlarını Telegram’a göndermeyiz. Google’dan aldığımız kanal ve video verilerini reklam veya profil oluşturma amacıyla kullanmayız.
                    </p>
                    <p>
                      <strong>Verileri nasıl saklıyoruz?</strong> Her yüklemede yeniden oturum açılmadan erişimi yenileyebilmek için erişim ve yenileme anahtarlarını kanal kimliğiyle birlikte sunucuda şifreli olarak saklarız.
                      Aynı videonun tekrar gönderilmesini önlemek için video kimliğini ve yayın durumunu veritabanına kaydederiz. Video kaydının oluşturulmasından 28 gün sonraki ilk bakımda YouTube’a ait video kimliğini, onay ve yayın bilgilerini sileriz.
                    </p>
                    <p>
                      <strong>Erişimi nasıl kaldırabilirsiniz?</strong> Kanal yöneticisi <a className="text-primary underline" href="https://myaccount.google.com/connections">Google Hesabı bağlantılarından</a> Deprem Wiki erişimini kaldırabilir.
                      Sunucumuz günde iki kez bağlantıyı kontrol eder. Google yenileme izninin geçersiz olduğunu bildirdiğinde kayıtlı anahtarları, kanal kimliğini ve YouTube yayın bilgilerini sileriz.
                      Bu işlem YouTube’daki videoları veya Telegram’daki mesajları silmez. Sunucumuzdaki yetkilendirme ve yayın kayıtlarının silinmesi için {EMAIL_LINK} adresine yazabilirsiniz.
                      Yüklediğiniz videoları YouTube Studio üzerinden yönetebilirsiniz.
                    </p>
                    <p>
                      <strong>Sınırlı kullanım:</strong> Deprem Wiki, Google API’lerinden aldığı bilgileri <a className="text-primary underline" href="https://developers.google.com/terms/api-services-user-data-policy">Google API Hizmetleri Kullanıcı Verileri Politikası</a>’na ve bu politikadaki Sınırlı Kullanım (Limited Use) şartlarına uygun olarak kullanır.
                    </p>
                    <p lang="en">
                      Deprem Wiki&apos;s use of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements.
                    </p>
                    <p>
                      Google’ın verileri nasıl işlediğini <a className="text-primary underline" href="https://policies.google.com/privacy?hl=tr">Google Gizlilik Politikası</a> üzerinden inceleyebilirsiniz.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                      5. Çerezler ve Benzer Teknolojiler
                    </h2>
                    <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                      Web sitemizde Google Analytics, Google AdSense ve Meta Pixel; ziyaret istatistikleri, reklam gösterimi ve ölçüm için çerez kullanır. Çerezleri tarayıcınızın ayarlarından silebilir veya engelleyebilirsiniz; site çerezler kapalıyken de çalışır.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                      6. Verilerin Saklanması ve Silinmesi
                    </h2>
                    <ul className="space-y-3 text-base text-gray-700 dark:text-gray-300 ml-6 mb-4">
                      <li className="list-disc">
                        Cihaz kaydınız, size bildirim gönderebilmemiz için gerekli olduğu sürece saklanır.
                      </li>
                      <li className="list-disc">
                        Tarayıcı eklentisini kaldırdığınızda açılan sayfa üzerinden cihaz kaydınız silinir.
                      </li>
                      <li className="list-disc">
                        Site ziyaret kayıtları, istatistik ve güvenlik amacıyla gerekli olduğu sürece saklanır.
                      </li>
                      <li className="list-disc">
                        Verilerinizin daha önce silinmesini istiyorsanız {EMAIL_LINK} adresine yazabilirsiniz.
                      </li>
                    </ul>
                    <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                      Bildirimleri cihazınızın ayarlarından istediğiniz zaman kapatabilirsiniz.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                      7. Verilerin Güvenliği
                    </h2>
                    <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                      Web sitemiz, uygulamalarımız ve sunucularımız arasındaki iletişim HTTPS ile şifrelenir. Kayıtlara yalnızca yetkili yöneticiler erişebilir.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                      8. Haklarınız
                    </h2>
                    <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                      6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) ve bulunduğunuz ülkede geçerliyse GDPR kapsamında:
                    </p>
                    <ul className="space-y-3 text-base text-gray-700 dark:text-gray-300 ml-6 mb-4">
                      <li className="list-disc">
                        Verilerinizin işlenip işlenmediğini öğrenebilir ve bilgi isteyebilirsiniz.
                      </li>
                      <li className="list-disc">
                        Yanlış veya eksik verilerin düzeltilmesini isteyebilirsiniz.
                      </li>
                      <li className="list-disc">
                        Verilerinizin silinmesini veya işlenmesinin sınırlandırılmasını isteyebilirsiniz.
                      </li>
                      <li className="list-disc">
                        Verilerinizin işlenmesine itiraz edebilir ve yetkili veri koruma kurumuna başvurabilirsiniz.
                      </li>
                    </ul>
                    <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                      Talepleriniz için {EMAIL_LINK} adresine yazın. Üyelik olmadığı için kaydınızı bulabilmemiz adına cihaz modeli gibi ek bilgi isteyebiliriz.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                      9. Çocukların Gizliliği
                    </h2>
                    <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                      Hizmetlerimiz çocuklara yönelik değildir ve 13 yaşından küçüklerden bilerek kişisel veri toplamayız. Böyle bir durumu fark ederseniz bize yazın, veriyi silelim.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                      10. Değişiklikler
                    </h2>
                    <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                      Bu politikayı güncelleyebiliriz. Güncel metin her zaman bu sayfada yayınlanır ve üstteki tarih değiştirilir.
                    </p>
                  </section>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
