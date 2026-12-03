import type { Region } from './types';

// Not: Zekeriyaköy bilinçli olarak eklenmedi (aynı çatı altındaki ayrı bir kurumun bölgesi).
export const regions: Region[] = [
  {
    slug: 'tarabya-dershane',
    name: 'Tarabya',
    locative: 'Tarabya’da',
    genitive: 'Tarabya’nın',
    ablative: 'Tarabya’dan',
    metaTitle: 'Tarabya Dershane | LGS ve YKS Kursu – Tarabya Final',
    description:
      'Tarabya’da LGS ve YKS hazırlık için dershane mi arıyorsunuz? Tarabya Final Özel Öğretim Kursu; 6-12. sınıf ve mezun programları, VIP sınıflar, deneme kulübü ve birebir rehberlik.',
    keywords: ['Tarabya dershane', 'Tarabya LGS kursu', 'Tarabya YKS kursu', 'Tarabya özel ders', 'Tarabya etüt merkezi'],
    intro:
      'Tarabya Final, adını aldığı semtin eğitim kurumlarından biri olarak yıllardır Tarabya’daki ortaokul ve lise öğrencilerini LGS ve YKS’ye hazırlıyor. Seviyeye göre oluşturulan sınıflar, danışman öğretmen takibi ve düzenli deneme sınavlarıyla öğrencilerimizi hedefledikleri okullara taşımayı amaçlıyoruz.',
    access:
      'Kurumumuz, Tarabya sahiline ve Tarabya merkezine yürüme mesafesindeki Ferahevler, Aydın Sokak No:13 adresindedir. Tarabya’da yaşayan öğrenciler okul çıkışında kısa sürede kuruma ulaşabilir; akşam derslerinden sonra eve dönüş de uzun bir yolculuk gerektirmez.',
    localNotes: [
      'Okul çıkışı doğrudan kursa gelinebilecek mesafe',
      'Hafta içi akşam ve hafta sonu ders seçenekleri',
      'Tarabya’daki ortaokul ve liselerin programına uyumlu ders saatleri',
    ],
    faqs: [
      {
        q: 'Tarabya’da LGS kursu ücretleri ne kadar?',
        a: 'Ücretler sınıf düzeyine, programın türüne (standart, VIP, özel dersli) ve haftalık ders saatine göre değişir. Güncel bilgi için 0212 223 82 83 numarasından bize ulaşabilirsiniz.',
      },
      {
        q: 'Tarabya Final’in adresi nerede?',
        a: 'Kurumumuz Ferahevler, Aydın Sokak No:13, 34457 Sarıyer/İstanbul adresinde, Tarabya merkezine yürüme mesafesindedir.',
      },
      {
        q: 'Tarabya’da hangi sınıflar için kurs var?',
        a: '6, 7 ve 8. sınıf (LGS), 10, 11 ve 12. sınıf (YKS) ve mezun öğrenciler için programlarımız bulunmaktadır. Ayrıca deneme kulübü ve birebir özel ders seçenekleri sunulmaktadır.',
      },
    ],
    neighbors: ['ferahevler-dershane', 'kirecburnu-dershane', 'yenikoy-dershane', 'sariyer-dershane'],
  },
  {
    slug: 'sariyer-dershane',
    name: 'Sarıyer',
    locative: 'Sarıyer’de',
    genitive: 'Sarıyer’in',
    ablative: 'Sarıyer’den',
    metaTitle: 'Sarıyer Dershane | LGS ve YKS Hazırlık Kursu – Tarabya Final',
    description:
      'Sarıyer’de LGS ve YKS hazırlık kursu: Tarabya Final Özel Öğretim Kursu. 6-12. sınıf ve mezun programları, seviye grupları, deneme kulübü, rehberlik. Ücretsiz ön görüşme için arayın.',
    keywords: ['Sarıyer dershane', 'Sarıyer LGS kursu', 'Sarıyer YKS kursu', 'Sarıyer özel öğretim kursu', 'Sarıyer etüt'],
    intro:
      'Sarıyer, Boğaz kıyısından Belgrad Ormanı’na kadar uzanan, pek çok köklü okulu barındıran bir ilçe. Tarabya Final Özel Öğretim Kursu, ilçenin farklı mahallelerinden gelen öğrencilere LGS ve YKS hazırlığında bütünlüklü bir program sunar: konu anlatımı, soru çözümü, deneme sınavları ve bireysel rehberlik tek çatı altında.',
    access:
      'Kurumumuz Sarıyer’in sahil şeridinde, Tarabya’daki Ferahevler semtinde yer alır. Sahil yolu üzerindeki toplu taşıma hatları sayesinde Sarıyer merkez, Büyükdere, Yeniköy ve İstinye yönlerinden ulaşım kolaydır; Bahçeköy ve Maslak tarafından gelen öğrenciler de kısa bir yolculukla kuruma ulaşabilir.',
    localNotes: [
      'Sarıyer’in sahil ve iç kesim mahallelerinden kolay ulaşım',
      'Ortaokul (LGS) ve lise (YKS) programları aynı kurumda',
      'Kardeşler için aynı adreste farklı sınıf programları',
    ],
    faqs: [
      {
        q: 'Sarıyer’de en iyi dershane hangisi?',
        a: 'En iyi kurum, öğrencinin ihtiyacına en uygun olandır. Sınıf mevcudu, deneme sistemi, rehberlik ve ulaşım gibi kriterleri karşılaştırmanızı öneririz. Tarabya Final’i yerinde görmek için ziyaret randevusu alabilirsiniz.',
      },
      {
        q: 'Sarıyer’de mezun öğrenciler için YKS kursu var mı?',
        a: 'Evet. Tarabya Final’de mezun öğrencilere özel YKS hazırlık programı bulunmaktadır.',
      },
      {
        q: 'Sarıyer’de dershaneler hangi saatlerde açık?',
        a: 'Kurumumuz hafta içi 09:00–21:00, cumartesi 09:00–18:00 saatleri arasında hizmet vermektedir. Ders programları sınıf düzeyine göre hafta içi akşam ve hafta sonu planlanır.',
      },
    ],
    neighbors: ['tarabya-dershane', 'buyukdere-dershane', 'maslak-dershane', 'bahcekoy-dershane'],
  },
  {
    slug: 'ferahevler-dershane',
    name: 'Ferahevler',
    locative: 'Ferahevler’de',
    genitive: 'Ferahevler’in',
    ablative: 'Ferahevler’den',
    metaTitle: 'Ferahevler Dershane | LGS ve YKS Kursu – Tarabya Final',
    description:
      'Ferahevler’de, Aydın Sokak’ta LGS ve YKS hazırlık kursu. Tarabya Final Özel Öğretim Kursu ile 6-12. sınıf ve mezun programları, VIP sınıflar ve birebir rehberlik mahallenizde.',
    keywords: ['Ferahevler dershane', 'Ferahevler LGS kursu', 'Ferahevler YKS kursu', 'Ferahevler özel ders'],
    intro:
      'Ferahevler’de oturan aileler için Tarabya Final, mahallenin içinde bir eğitim kurumu. Öğrenciler yürüyerek kursa gelebiliyor, veliler de servis ve uzun yol derdi olmadan çocuklarının eğitimini yakından takip edebiliyor.',
    access:
      'Kurumumuz doğrudan Ferahevler Mahallesi’nde, Aydın Sokak No:13’tedir. Mahallenin hemen her noktasından yürüme mesafesinde olduğumuz için akşam derslerinden sonra eve dönüş güvenli ve kısadır.',
    localNotes: [
      'Mahalle içinde, yürüme mesafesinde kurum',
      'Velilerin öğretmenlerle yüz yüze görüşmesi için kolay erişim',
      'Ders aralarında ve etüt saatlerinde kurumda çalışma imkânı',
    ],
    faqs: [
      {
        q: 'Ferahevler’de LGS kursu var mı?',
        a: 'Evet. Tarabya Final Özel Öğretim Kursu, Ferahevler Mahallesi Aydın Sokak No:13’te 6, 7 ve 8. sınıflar için LGS hazırlık programları sunmaktadır.',
      },
      {
        q: 'Ferahevler’den kursa servis gerekiyor mu?',
        a: 'Kurumumuz mahallenin içinde yer aldığı için Ferahevler’de yaşayan öğrenciler genellikle yürüyerek ulaşabilmektedir.',
      },
    ],
    neighbors: ['tarabya-dershane', 'kirecburnu-dershane', 'sariyer-dershane'],
  },
  {
    slug: 'yenikoy-dershane',
    name: 'Yeniköy',
    locative: 'Yeniköy’de',
    genitive: 'Yeniköy’ün',
    ablative: 'Yeniköy’den',
    metaTitle: 'Yeniköy Dershane | LGS ve YKS Kursu – Tarabya Final',
    description:
      'Yeniköy’e yakın LGS ve YKS kursu arayanlar için Tarabya Final Özel Öğretim Kursu. Seviye grupları, deneme kulübü, VIP ve özel dersli programlar. Yeniköy’den kolay ulaşım.',
    keywords: ['Yeniköy dershane', 'Yeniköy LGS kursu', 'Yeniköy YKS kursu', 'Yeniköy özel ders'],
    intro:
      'Yeniköy, Boğaz’ın en köklü semtlerinden biri ve çevresindeki okullarıyla güçlü bir eğitim geleneğine sahip. Yeniköy’de yaşayan ortaokul ve lise öğrencileri, Tarabya Final’in LGS ve YKS programlarına kısa bir yolculukla katılabiliyor.',
    access:
      'Yeniköy ile Tarabya sahil yolu üzerinden birbirine komşudur. Sahil hattındaki toplu taşıma ile Yeniköy’den Tarabya’ya geçiş kısa sürer; kurumumuz Tarabya’daki Ferahevler semtinde, sahil yoluna yakın konumdadır.',
    localNotes: [
      'Sahil yolu üzerinden kısa ulaşım',
      'Yeniköy’deki okulların ders saatlerine uygun akşam programları',
      'Hafta sonu yoğun LGS/YKS programları',
    ],
    faqs: [
      {
        q: 'Yeniköy’e en yakın dershane hangisi?',
        a: 'Tarabya Final Özel Öğretim Kursu, Yeniköy’e komşu Tarabya’da, Ferahevler semtinde yer alır ve sahil yolu üzerinden kolayca ulaşılabilir.',
      },
      {
        q: 'Yeniköy’den gelen öğrenciler için hangi programlar uygun?',
        a: 'Ortaokul öğrencileri için 6-8. sınıf LGS programları, lise öğrencileri için 10-12. sınıf YKS programları ve mezun programı uygundur. Yoğun okul programı olan öğrenciler için VIP ve özel dersli seçenekler de mevcuttur.',
      },
    ],
    neighbors: ['tarabya-dershane', 'istinye-dershane', 'emirgan-dershane'],
  },
  {
    slug: 'kirecburnu-dershane',
    name: 'Kireçburnu',
    locative: 'Kireçburnu’nda',
    genitive: 'Kireçburnu’nun',
    ablative: 'Kireçburnu’ndan',
    metaTitle: 'Kireçburnu Dershane | LGS ve YKS Kursu – Tarabya Final',
    description:
      'Kireçburnu’na komşu Tarabya’da LGS ve YKS hazırlık kursu. Tarabya Final Özel Öğretim Kursu: seviye grupları, danışman öğretmen, deneme kulübü ve birebir özel ders.',
    keywords: ['Kireçburnu dershane', 'Kireçburnu LGS kursu', 'Kireçburnu YKS kursu', 'Kireçburnu özel ders'],
    intro:
      'Kireçburnu, Tarabya ile Büyükdere arasında kalan sakin bir sahil semti. Kireçburnu’ndaki öğrenciler için Tarabya Final, hem yakın hem de LGS ve YKS’ye yönelik kapsamlı programlarıyla pratik bir seçenek.',
    access:
      'Kireçburnu, Tarabya’nın hemen kuzeyinde yer alır. Kurumumuzun bulunduğu Ferahevler’e sahil yolu ve iç yollar üzerinden kısa sürede ulaşılabilir; pek çok öğrencimiz bu mesafeyi yürüyerek ya da birkaç durak toplu taşımayla geçmektedir.',
    localNotes: [
      'Tarabya’ya komşu, kısa mesafe',
      'Akşam dersleri sonrası güvenli ve hızlı dönüş',
      'Kardeşler için farklı sınıf programları tek adreste',
    ],
    faqs: [
      {
        q: 'Kireçburnu’ndan Tarabya Final’e nasıl gidilir?',
        a: 'Kireçburnu’ndan sahil yolu üzerinden Tarabya yönüne geçerek Ferahevler’deki kurumumuza kısa sürede ulaşabilirsiniz. Yol tarifi için iletişim sayfamızdaki Google Haritalar bağlantısını kullanabilirsiniz.',
      },
      {
        q: 'Kireçburnu’nda YKS kursu var mı?',
        a: 'Kireçburnu’na komşu Tarabya’daki kurumumuzda 10, 11, 12. sınıf ve mezun öğrenciler için YKS hazırlık programları bulunmaktadır.',
      },
    ],
    neighbors: ['tarabya-dershane', 'buyukdere-dershane', 'ferahevler-dershane'],
  },
  {
    slug: 'buyukdere-dershane',
    name: 'Büyükdere',
    locative: 'Büyükdere’de',
    genitive: 'Büyükdere’nin',
    ablative: 'Büyükdere’den',
    metaTitle: 'Büyükdere Dershane | LGS ve YKS Kursu – Tarabya Final',
    description:
      'Büyükdere’ye yakın LGS ve YKS kursu: Tarabya Final Özel Öğretim Kursu. 6-12. sınıf ve mezun programları, deneme kulübü, rehberlik ve VIP sınıflar. Ücretsiz ön görüşme.',
    keywords: ['Büyükdere dershane', 'Büyükdere LGS kursu', 'Büyükdere YKS kursu', 'Büyükdere özel ders'],
    intro:
      'Büyükdere, Sarıyer merkezine yakın, kalabalık ve canlı bir semt. Büyükdere’de yaşayan öğrenciler için Tarabya Final, LGS ve YKS hazırlığında seviyeye göre sınıflar ve bireysel takip sunan bir kurum.',
    access:
      'Büyükdere’den Tarabya’ya sahil yolu üzerinden Kireçburnu geçilerek ulaşılır. Bu hattaki düzenli toplu taşıma seferleri sayesinde Büyükdere’deki öğrenciler okul sonrası derslere rahatlıkla yetişebilir.',
    localNotes: [
      'Sahil hattı toplu taşımasıyla doğrudan ulaşım',
      'Hafta içi akşam ve hafta sonu esnek ders saatleri',
      'Deneme sınavları ve birebir analiz',
    ],
    faqs: [
      {
        q: 'Büyükdere’de LGS kursu arıyorum, hangi programı seçmeliyim?',
        a: 'Öğrencinin seviyesine göre 8. Sınıf, 8. Sınıf VIP veya 8. Sınıf VIP Özel Dersli programlarından biri uygun olabilir. Ücretsiz seviye görüşmesinde birlikte karar verebiliriz.',
      },
      {
        q: 'Büyükdere’den kursa ulaşım ne kadar sürer?',
        a: 'Trafik durumuna bağlı olmakla birlikte Büyükdere’den sahil yolu üzerinden Tarabya’ya ulaşım genellikle kısa sürer.',
      },
    ],
    neighbors: ['kirecburnu-dershane', 'sariyer-dershane', 'bahcekoy-dershane'],
  },
  {
    slug: 'istinye-dershane',
    name: 'İstinye',
    locative: 'İstinye’de',
    genitive: 'İstinye’nin',
    ablative: 'İstinye’den',
    metaTitle: 'İstinye Dershane | LGS ve YKS Kursu – Tarabya Final',
    description:
      'İstinye’ye yakın LGS ve YKS hazırlık kursu arıyorsanız Tarabya Final Özel Öğretim Kursu: seviye grupları, VIP sınıflar, deneme kulübü ve danışman öğretmen takibi.',
    keywords: ['İstinye dershane', 'İstinye LGS kursu', 'İstinye YKS kursu', 'İstinye özel ders'],
    intro:
      'İstinye, Boğaz’ın Avrupa yakasında, Yeniköy ile Emirgan arasında yer alan bir semt. İstinye’deki öğrenciler, Tarabya Final’in LGS ve YKS programlarına sahil yolu üzerinden kolayca ulaşabiliyor.',
    access:
      'İstinye’den Tarabya’ya sahil yolu üzerinden Yeniköy geçilerek ulaşılır. Sahil hattındaki toplu taşıma seçenekleri, İstinye’den gelen öğrencilerin akşam ve hafta sonu derslerine katılımını kolaylaştırır.',
    localNotes: [
      'Sahil yolu üzerinden doğrudan bağlantı',
      'Yoğun okul programına uygun VIP ve özel dersli seçenekler',
      'Düzenli veli bilgilendirmesi',
    ],
    faqs: [
      {
        q: 'İstinye’de YKS kursu var mı?',
        a: 'İstinye’ye sahil yolu üzerinden yakın olan Tarabya’daki kurumumuzda 10, 11, 12. sınıf ve mezun öğrenciler için YKS programları bulunmaktadır.',
      },
      {
        q: 'İstinye’den gelen öğrenciler hafta sonu derslerine katılabilir mi?',
        a: 'Evet. LGS ve YKS programlarımızın önemli bir bölümü hafta sonu yoğunlaştırılmış ders düzeniyle planlanmaktadır.',
      },
    ],
    neighbors: ['yenikoy-dershane', 'emirgan-dershane', 'maslak-dershane'],
  },
  {
    slug: 'emirgan-dershane',
    name: 'Emirgan',
    locative: 'Emirgan’da',
    genitive: 'Emirgan’ın',
    ablative: 'Emirgan’dan',
    metaTitle: 'Emirgan Dershane | LGS ve YKS Kursu – Tarabya Final',
    description:
      'Emirgan’dan ulaşılabilir LGS ve YKS hazırlık kursu: Tarabya Final Özel Öğretim Kursu. 6-12. sınıf ve mezun programları, birebir özel ders, deneme kulübü ve rehberlik.',
    keywords: ['Emirgan dershane', 'Emirgan LGS kursu', 'Emirgan YKS kursu', 'Emirgan özel ders'],
    intro:
      'Emirgan, korusu ve Boğaz manzarasıyla bilinen sakin bir semt. Emirgan’da yaşayan aileler için Tarabya Final, LGS ve YKS hazırlığında bireysel takibi ön planda tutan bir eğitim kurumu.',
    access:
      'Emirgan’dan Tarabya’ya sahil yolu üzerinden İstinye ve Yeniköy geçilerek ulaşılır. Hafta sonu yoğun programlarımız, Emirgan’dan gelen öğrencilerin daha az yolculukla daha fazla ders saati almasını sağlar.',
    localNotes: [
      'Hafta sonu yoğunlaştırılmış programlar',
      'Birebir özel ders ile esnek takvim',
      'Deneme kulübü ile düzenli ölçme',
    ],
    faqs: [
      {
        q: 'Emirgan’dan Tarabya Final’e ulaşım kolay mı?',
        a: 'Emirgan’dan sahil yolu üzerinden Tarabya’ya düzenli toplu taşıma bulunur. Hafta sonu programları, yolculuk sayısını azaltacak şekilde planlanmıştır.',
      },
      {
        q: 'Emirgan’da birebir özel ders alınabilir mi?',
        a: 'Kurumumuzda birebir özel ders seçeneği mevcuttur. Dersler öğrencinin programına göre planlanır ve kurumda yapılır.',
      },
    ],
    neighbors: ['istinye-dershane', 'yenikoy-dershane', 'maslak-dershane'],
  },
  {
    slug: 'bahcekoy-dershane',
    name: 'Bahçeköy',
    locative: 'Bahçeköy’de',
    genitive: 'Bahçeköy’ün',
    ablative: 'Bahçeköy’den',
    metaTitle: 'Bahçeköy Dershane | LGS ve YKS Kursu – Tarabya Final',
    description:
      'Bahçeköy’e yakın LGS ve YKS kursu: Tarabya Final Özel Öğretim Kursu. Seviye grupları, VIP sınıflar, mezun programı ve rehberlik. Bahçeköy’den Tarabya’ya kolay ulaşım.',
    keywords: ['Bahçeköy dershane', 'Bahçeköy LGS kursu', 'Bahçeköy YKS kursu', 'Bahçeköy özel ders'],
    intro:
      'Bahçeköy, Belgrad Ormanı’nın kıyısında, Sarıyer’in iç kesiminde yer alan yeşil bir semt. Bahçeköy’de yaşayan öğrenciler için Tarabya Final, LGS ve YKS hazırlığında sahil şeridindeki en ulaşılabilir kurumlardan biri.',
    access:
      'Bahçeköy’den Tarabya’ya Sarıyer’in iç yolları üzerinden inilerek ulaşılır. Kurumumuzun Ferahevler’deki konumu, Bahçeköy yönünden gelen öğrenciler için sahil merkezine inmeden ulaşılabilecek bir noktadadır.',
    localNotes: [
      'İç yollardan sahile inmeden ulaşım',
      'Hafta sonu yoğun program ile daha az yolculuk',
      'Mezun öğrenciler için gündüz programı',
    ],
    faqs: [
      {
        q: 'Bahçeköy’de dershane var mı?',
        a: 'Bahçeköy’e yakın Tarabya’daki kurumumuz, Bahçeköy’deki öğrencilere LGS ve YKS hazırlık programları sunmaktadır.',
      },
      {
        q: 'Bahçeköy’den gelen mezun öğrenciler için program var mı?',
        a: 'Evet. Mezun programımız gündüz saatlerinde planlanır ve Bahçeköy gibi iç kesimlerden gelen öğrenciler için trafiğin daha sakin olduğu saatlere denk gelir.',
      },
    ],
    neighbors: ['sariyer-dershane', 'buyukdere-dershane', 'maslak-dershane'],
  },
  {
    slug: 'maslak-dershane',
    name: 'Maslak',
    locative: 'Maslak’ta',
    genitive: 'Maslak’ın',
    ablative: 'Maslak’tan',
    metaTitle: 'Maslak Dershane | LGS ve YKS Kursu – Tarabya Final',
    description:
      'Maslak ve çevresinde yaşayan öğrenciler için LGS ve YKS hazırlık kursu: Tarabya Final Özel Öğretim Kursu. VIP sınıflar, özel dersli programlar, deneme kulübü ve rehberlik.',
    keywords: ['Maslak dershane', 'Maslak LGS kursu', 'Maslak YKS kursu', 'Maslak özel ders'],
    intro:
      'Maslak, Sarıyer’in iş ve konut merkezlerinden biri. Maslak ve çevresindeki sitelerde yaşayan aileler için Tarabya Final, LGS ve YKS hazırlığında küçük sınıflar ve bireysel takip sunan bir seçenek.',
    access:
      'Maslak’tan Tarabya’ya Sarıyer’in iç bağlantı yolları üzerinden ulaşılır. Yoğun iş temposundaki veliler için hafta sonu programları ve kurumda verilen birebir dersler, ulaşım planlamasını kolaylaştırır.',
    localNotes: [
      'Çalışan veliler için hafta sonu yoğun programlar',
      'VIP ve özel dersli küçük sınıflar',
      'Düzenli veli bilgilendirme raporları',
    ],
    faqs: [
      {
        q: 'Maslak’ta yaşayan öğrenciler için hangi program uygun?',
        a: 'Okul programı yoğun olan öğrenciler için hafta sonu ağırlıklı LGS ve YKS programları ile VIP ve özel dersli seçenekler uygundur.',
      },
      {
        q: 'Maslak’tan kursa ulaşım nasıl?',
        a: 'Maslak’tan Sarıyer’in iç bağlantı yollarıyla Tarabya’ya ulaşılabilir. Yol tarifi için iletişim sayfamızdaki Google Haritalar bağlantısını kullanabilirsiniz.',
      },
    ],
    neighbors: ['istinye-dershane', 'sariyer-dershane', 'bahcekoy-dershane'],
  },
];

export function getRegion(slug: string) {
  return regions.find((r) => r.slug === slug);
}
