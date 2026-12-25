/**
 * Türkiye ilçe adları (Türkçe harflerle). Kandilli "SINDIRGI" gibi ASCII yazdığı için doğru yazım buradan bulunur.
 * Kaynak: GeoNames (geonames.org), CC BY 4.0; deprem-backend/resources/data/yerler.json ile aynı liste + eksik birkaç ilçe.
 */
export const DISTRICTS = (
  "Abana,Acıgöl,Acıpayam,Adaklı,Adalar,Adilcevaz,Afşin,Ahlat,Ahmetli,Ahırlı,Akdağmadeni,Akhisar,Akkuş,Akköy," +
  "Akkışla,Akpınar,Akseki,Aksu,Akyaka,Akyazı,Akyurt,Akçaabat,Akçadağ,Akçakale,Akçakent,Akçakoca,Akören," +
  "Akıncılar,Akşehir,Alaca,Alacakaya,Aladağ,Alanya,Alaplı,Alaçam,Alaşehir,Aliağa,Almus,Alpu,Altunhisar," +
  "Altınekin,Altınordu,Altınova,Altıntaş,Altınyayla,Altınözü,Alucra,Amasra,Anamur,Andırın,Araban,Araklı,Aralık," +
  "Arapgir,Araç,Ardanuç,Ardeşen,Arguvan,Arhavi,Arifiye,Armutlu,Arnavutköy,Arpaçay,Arsin,Arsuz,Artova,Arıcak," +
  "Asarcık,Aslanapa,Atabey,Ataşehir,Atkaracalar,Avanos,Ayancık,Ayaş,Aybastı,Aydıncık,Aydıntepe,Ayrancı,Ayvacık," +
  "Ayvalık,Azdavay,Aziziye,Ağaçören,Ağlasun,Ağlı,Ağın,Aşkale,Babadağ,Babaeski,Bafra,Bahçe,Bahçelievler," +
  "Bahçesaray,Bahşılı,Baklan,Bala,Balya,Balışeyh,Banaz,Bandırma,Baskil,Battalgazi,Bayat,Baykan,Bayraklı," +
  "Bayramiç,Bayramören,Bayındır,Bağcılar,Bağlar,Başakşehir,Başkale,Başmakçı,Başyayla,Başçiftlik,Bekilli,Belen," +
  "Bergama,Besni,Beyağaç,Beydağ,Beykoz,Beylikdüzü,Beylikova,Beypazarı,Beytüşşebap,Beyşehir,Beşikdüzü,Beşiri," +
  "Biga,Bigadiç,Birecik,Bismil,Bodrum,Bolvadin,Bor,Bornova,Borçka,Boyabat,Bozcaada,Bozdoğan,Bozkurt,Bozkır," +
  "Bozova,Boztepe,Bozyazı,Bozüyük,Boğazkale,Boğazlıyan,Buca,Bucak,Buharkent,Bulancak,Bulanık,Buldan,Burhaniye," +
  "Bünyan,Büyükorhan,Büyükçekmece,Ceyhan,Ceylanpınar,Cide,Cihanbeyli,Cizre,Cumayeri,Daday,Dalaman,Damal,Darende," +
  "Dargeçit,Darıca,Datça,Dazkırı,Delice,Demirci,Demirözü,Demre,Derbent,Derebucak,Dereli,Derepazarı,Derik," +
  "Derince,Derinkuyu,Dernekpazarı,Develi,Devrek,Devrekani,Dicle,Didim,Digor,Dikili,Dikmen,Dinar,Divriği,Diyadin," +
  "Dodurga,Domaniç,Doğanhisar,Doğankent,Doğanyol,Doğanyurt,Doğanşar,Doğanşehir,Doğubayazıt,Dumlupınar,Durağan," +
  "Dursunbey,Dörtdivan,Dörtyol,Döşemealtı,Düziçi,Düzköy,Eceabat,Edremit,Eflani,Ekinözü,Elbeyli,Elbistan,Eldivan," +
  "Eleşkirt,Elmadağ,Elmalı,Emet,Emirdağ,Emirgazi,Enez,Erbaa,Erciş,Erdek,Erdemli,Erenler,Ereğli,Erfelek,Ergani," +
  "Ermenek,Eruh,Erzin,Esenler,Esenyurt,Eskil,Eskipazar,Espiye,Etimesgut,Evciler,Evren,Eynesil,Eyüp,Ezine,Eğil," +
  "Eğirdir,Eşme,Fatih,Fatsa,Feke,Felahiye,Ferizli,Fethiye,Finike,Foça,Fındıklı,Gaziemir,Gazipaşa,Gebze,Gediz," +
  "Gelendost,Gelibolu,Gemerek,Gemlik,Genç,Gercüş,Gerede,Gerger,Germencik,Gerze,Gevaş,Geyve,Göksun,Gökçeada," +
  "Gökçebey,Gölbaşı,Gölcük,Göle,Gölhisar,Gölköy,Gölmarmara,Gölova,Gölpazarı,Gölyaka,Gömeç,Gönen,Gördes,Görele," +
  "Göynücek,Göynük,Güce,Güdül,Gülağaç,Gülnar,Gülyalı,Gülşehir,Gümüşhacıköy,Gümüşova,Gündoğmuş,Güney,Güneysu," +
  "Güneysınır,Günyüzü,Gürgentepe,Güroymak,Gürpınar,Gürsu,Gürün,Güzelyurt,Güçlükonak,Hacıbektaş,Hacılar,Hadim," +
  "Hafik,Halfeti,Halkapınar,Hamamözü,Hamur,Han,Hanak,Hani,Hanönü,Harmancık,Harran,Hasanbeyli,Hasankeyf,Hasköy," +
  "Hassa,Havran,Havsa,Havza,Haymana,Hayrabolu,Hayrat,Hazro,Hekimhan,Hemşin,Hendek,Hilvan,Hisarcık,Hizan,Hocalar," +
  "Honaz,Hopa,Horasan,Hozat,Hüyük,Hınıs,Ilgaz,Ilgın,Kabadüz,Kabataş,Kadirli,Kadınhanı,Kadışehri,Kahramankazan," +
  "Kale,Kalecik,Kalkandere,Kaman,Kandıra,Kangal,Kapaklı,Karabağlar,Karaburun,Karacabey,Karacasu,Karahallı," +
  "Karaisalı,Karakeçili,Karakoyunlu,Karakoçan,Karaköprü,Karamanlı,Karamürsel,Karapürçek,Karapınar,Karasu," +
  "Karatay,Karataş,Karayazı,Karaçoban,Kargı,Karkamış,Karlıova,Karpuzlu,Kartepe,Karşıyaka,Kavak,Kavaklıdere," +
  "Kayapınar,Kaynarca,Kaynaşlı,Kazımkarabekir,Kağıthane,Kağızman,Kaş,Keban,Keles,Kelkit,Kemah,Kemaliye," +
  "Kemalpaşa,Kemer,Kepez,Kepsut,Keskin,Kestel,Keçiborlu,Keşan,Keşap,Kilimli,Kiraz,Kiğı,Kocaali,Kocaköy," +
  "Kocasinan,Kofçaz,Konak,Konyaaltı,Korgan,Korgun,Korkut,Korkuteli,Kovancılar,Koyulhisar,Kozaklı,Kozan,Kozlu," +
  "Kozluk,Koçarlı,Kula,Kulp,Kulu,Kuluncak,Kumlu,Kumluca,Kumru,Kurtalan,Kurucaşile,Kurşunlu,Kuyucak,Kuşadası," +
  "Kâhta,Köprübaşı,Köprüköy,Körfez,Köse,Köyceğiz,Köşk,Küre,Kürtün,Küçükçekmece,Kıbrıscık,Kınık,Kırkağaç," +
  "Kırıkhan,Kızılcahamam,Kızıltepe,Kızılören,Kızılırmak,Ladik,Lapseki,Laçin,Lice,Lâlapaşa,Lüleburgaz,Maden," +
  "Mahmudiye,Malazgirt,Malkara,Maltepe,Mamak,Manavgat,Manyas,Marmara,Marmara Ereğlisi,Marmaris,Mazgirt,Mazıdağı," +
  "Maçka,Mecitözü,Melikgazi,Menderes,Menemen,Mengen,Menteşe,Meram,Meriç,Merkezefendi,Merzifon,Mesudiye,Mezitli," +
  "Midyat,Mihalgazi,Mihalıçcık,Milas,Mucur,Mudanya,Mudurnu,Muradiye,Muratlı,Muratpaşa,Murgul,Musabeyli," +
  "Mustafakemalpaşa,Mut,Mutki,Nallıhan,Narman,Nazilli,Nazimiye,Niksar,Nilüfer,Nizip,Nurdağı,Nurhak,Nusaybin," +
  "Odunpazarı,Of,Oltu,Olur,Ondokuzmayıs,Orhaneli,Orhangazi,Orta,Ortaca,Ortaköy,Osmancık,Osmaneli,Osmangazi," +
  "Otlukbeli,Ovacık,Oğuzeli,Oğuzlar,Palandöken,Palu,Pamukkale,Pamukova,Pasinler,Patnos,Payas,Pazar,Pazarcık," +
  "Pazarlar,Pazaryeri,Pazaryolu,Pehlivanköy,Pendik,Pertek,Pervari,Perşembe,Piraziz,Polateli,Polatlı,Posof," +
  "Pozantı,Pülümür,Pursaklar,Pülümür,Pütürge,Pınarbaşı,Pınarhisar,Refahiye,Reyhanlı,Reşadiye,Safranbolu," +
  "Saimbeyli,Salihli,Salıpazarı,Samandağ,Samsat,Sancaktepe,Sandıklı,Sapanca,Saray,Saraydüzü,Saraykent,Sarayköy," +
  "Sarayönü,Saruhanlı,Sarıcakaya,Sarıgöl,Sarıkamış,Sarıkaya,Sarıoğlan,Sarıveliler,Sarıyahşi,Sarız,Sarıçam,Sason," +
  "Savaştepe,Savur,Seben,Seferihisar,Selendi,Selim,Selçuk,Selçuklu,Senirkent,Serdivan,Serik,Serinhisar,Seydiler," +
  "Seydişehir,Seyhan,Seyitgazi,Silifke,Silivri,Silopi,Silvan,Simav,Sinanpaşa,Sincik,Sivaslı,Siverek,Sivrice," +
  "Sivrihisar,Solhan,Soma,Sorgun,Sulakyurt,Sultanbeyli,Sultandağı,Sultangazi,Sultanhanı,Sultanhisar,Suluova," +
  "Sulusaray,Sumbas,Sungurlu,Sur,Suruç,Susurluk,Susuz,Suşehri,Söke,Söğüt,Söğütlü,Süloğlu,Sürmene,Sütçüler," +
  "Sındırgı,Talas,Taraklı,Tarsus,Tatvan,Tavas,Tavşanlı,Taşkent,Taşköprü,Taşlıçay,Taşova,Tefenni,Tekkeköy,Tekman," +
  "Tepebaşı,Tercan,Termal,Terme,Tillo,Tire,Tirebolu,Tomarza,Tonya,Toprakkale,Torbalı,Tortum,Torul,Tosya," +
  "Tufanbeyli,Turgutlu,Turhal,Tut,Tutak,Tuzluca,Tuzlukçu,Türkeli,Türkoğlu,Ula,Ulaş,Ulubey,Uluborlu,Uludere," +
  "Ulukışla,Ulus,Urla,Üzümlü,Uzundere,Uzunköprü,Uğurludağ,Vakfıkebir,Varto,Vezirköprü,Viranşehir,Vize,Yahyalı," +
  "Yahşihan,Yakakent,Yakutiye,Yalvaç,Yalıhüyük,Yapraklı,Yatağan,Yavuzeli,Yayladağı,Yayladere,Yazıhan,Yağlıdere," +
  "Yedisu,Yenice,Yenifakılı,Yenipazar,Yeniçağa,Yenişarbademli,Yenişehir,Yerköy,Yeşilhisar,Yeşilli,Yeşilova," +
  "Yeşilyurt,Yomra,Yumurtalık,Yunak,Yusufeli,Yüksekova,Yüreğir,Yıldırım,Yıldızeli,Yığılca,Zara,Zeytinburnu,Zile," +
  "Çal,Çaldıran,Çamardı,Çamaş,Çameli,Çamlıdere,Çamlıhemşin,Çamlıyayla,Çamoluk,Çan,Çanakçı,Çandır,Çankaya,Çardak," +
  "Çarşamba,Çarşıbaşı,Çat,Çatak,Çatalca,Çatalpınar,Çatalzeytin,Çavdarhisar,Çavdır,Çay,Çaybaşı,Çaycuma,Çayeli," +
  "Çaykara,Çayıralan,Çayırlı,Çayırova,Çağlayancerit,Çekerek,Çekmeköy,Çelebi,Çelikhan,Çeltik,Çeltikçi,Çemişgezek," +
  "Çerkezköy,Çerkeş,Çermik,Çeşme,Çifteler,Çiftlik,Çiftlikköy,Çilimli,Çine,Çivril,Çiçekdağı,Çiğli,Çobanlar,Çorlu," +
  "Çubuk,Çukurca,Çumra,Çüngüş,Çıldır,Çınar,Çınarcık,Ödemiş,Ömerli,Özalp,Özvatan,Ümraniye,Ünye,Ürgüp,Üsküdar," +
  "İbradı,İdil,İhsangazi,İhsaniye,İkizce,İkizdere,İliç,İlkadım,İmamoğlu,İmranlı,İncesu,İncirliova,İnebolu," +
  "İnegol,İnhisar,İnönü,İpsala,İscehisar,İskenderun,İskilip,İslahiye,İspir,İvrindi,İyidere,İznik,Şabanözü," +
  "Şahinbey,Şalpazarı,Şaphane,Şarkîkaraağaç,Şarköy,Şarkışla,Şavşat,Şebin Karahisar,Şefaatlı,Şehitkamil,Şemdinli," +
  "Şenkaya,Şenpazar,Şereflikoçhisar,Şile,Şiran,Şirvan,Şişli,Şuhut," +
  "Avcılar,Bakırköy,Bayrampaşa,Beşiktaş,Beyoğlu,Gaziosmanpaşa,Güngören,Kadıköy,Kartal,Sarıyer,Tuzla,Altındağ," +
  "Keçiören,Sincan,Yenimahalle,Balçova,Güzelbahçe,Narlıdere,Başiskele,Dilovası,İzmit,Adapazarı,Atakum,Canik,Akdeniz,Toroslar,Çukurova,Ergene,Seydikemer"
).split(",");
