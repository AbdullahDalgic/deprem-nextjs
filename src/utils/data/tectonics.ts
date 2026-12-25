/** İllerin deprem bölgesi: kısa, kaynaklı anlatım. Kaynaklar ProvinceFaults ve /fay-hatti-haritasi sayfasında gösterilir. */
export type TectonicZone = "marmara" | "ege" | "kuzey" | "guneydogu" | "dogu" | "ic";

export const ZONES: Record<TectonicZone, { title: string; text: string }> = {
  marmara: {
    title: "Marmara ve Kuzey Anadolu Fay Zonu",
    text: "Kuzey Anadolu Fay Zonu Marmara'da kollara ayrılır; kuzey kolu Marmara Denizi'nin altından geçer. Bu nedenle karada fay izi az olan illerde de denizdeki bir deprem kuvvetli hissedilebilir. 1912 Mürefte ve 1999 Gölcük depremleri bu zonda oldu.",
  },
  ege: {
    title: "Batı Anadolu açılma bölgesi",
    text: "Batı Anadolu yaklaşık kuzey–güney yönünde açılıyor. Bu yüzden bölgede bir bloğun aşağı kaydığı normal faylar yaygındır; Gediz ve Büyük Menderes gibi çöküntü ovaları bu fayların önünde oluşmuştur. Küçük depremler sık, zaman zaman da günler süren deprem dizileri görülür.",
  },
  kuzey: {
    title: "Kuzey Anadolu Fay Zonu",
    text: "Kuzey Anadolu Fay Zonu, Bingöl'ün Karlıova ilçesinden batıya uzanan sağ yanal atımlı bir fay zonudur. 1939 Erzincan depremiyle başlayan büyük deprem serisi, ağırlıklı olarak batıya ilerleyerek 1999'da Gölcük ve Düzce'ye ulaştı. Karadeniz kıyısındaki iller zonun kuzeyinde kalır, ancak büyük depremlerin sarsıntısından etkilenebilir.",
  },
  guneydogu: {
    title: "Doğu Anadolu Fay Zonu",
    text: "Doğu Anadolu Fay Zonu, Karlıova'dan güneybatıya, Hatay yönüne uzanan sol yanal atımlı bir fay zonudur. 2020'deki Doğanyol–Sivrice depremi ve 6 Şubat 2023'teki Pazarcık depremi bu zonda oldu. Zonun dışında kalan illerde de 2023 depremleri ağır hasara yol açtı.",
  },
  dogu: {
    title: "Doğu Anadolu sıkışma bölgesi",
    text: "Arap levhası kuzeye doğru hareket ederek Doğu Anadolu'yu sıkıştırıyor. Bölgede hem blokların üst üste bindiği ters faylar hem de yanal atımlı faylar bulunur. 1976 Çaldıran ve 2011 Van depremleri bu bölgede oldu.",
  },
  ic: {
    title: "İç Anadolu ve Akdeniz kıyısı",
    text: "Bu iller Türkiye'nin iki büyük fay zonunun arasında ya da dışında kalır; büyük depremler kuzeydeki ve doğudaki zonlara göre daha seyrektir. Yine de bölgede Tuz Gölü ve Ecemiş gibi diri faylar vardır; deprem tehlikesi sıfır değildir.",
  },
};

const GROUPS: Record<TectonicZone, string> = {
  marmara: "istanbul kocaeli sakarya yalova bursa balikesir canakkale tekirdag edirne kirklareli bilecik",
  ege: "izmir manisa aydin denizli mugla usak kutahya afyonkarahisar burdur isparta",
  kuzey:
    "duzce bolu karabuk cankiri kastamonu corum amasya tokat samsun sivas giresun gumushane erzincan bartin zonguldak sinop ordu trabzon rize artvin bayburt",
  guneydogu:
    "bingol elazig malatya adiyaman kahramanmaras gaziantep hatay osmaniye kilis adana tunceli diyarbakir sanliurfa",
  dogu: "van bitlis mus agri igdir kars ardahan erzurum hakkari sirnak siirt batman mardin",
  ic: "ankara eskisehir konya kayseri nevsehir nigde aksaray kirsehir kirikkale yozgat karaman antalya mersin",
};

export const PROVINCE_ZONE = Object.fromEntries(
  Object.entries(GROUPS).flatMap(([zone, slugs]) => slugs.split(" ").map((slug) => [slug, zone])),
) as Record<string, TectonicZone>;
