import type { BlogPost } from './types';

const IMG = (id: string) => `https://images.unsplash.com/${id}?w=1400&q=80`;

export const yksPosts: BlogPost[] = [
  {
    slug: 'sariyer-dershane-secimi',
    title: 'Sarıyer’de Dershane Seçerken Dikkat Edilmesi Gereken 7 Kriter',
    metaTitle: 'Sarıyer Dershane Seçimi: Dikkat Edilecek 7 Kriter',
    description:
      'Sarıyer, Tarabya, Yeniköy ve çevresinde LGS veya YKS için dershane ararken nelere bakmalısınız? Sınıf mevcudu, öğretmen kadrosu, deneme sistemi, rehberlik ve ulaşım dahil 7 kriter.',
    keywords: ['Sarıyer dershane', 'Sarıyer LGS kursu', 'Sarıyer YKS kursu', 'Tarabya dershane', 'en iyi dershane Sarıyer'],
    category: 'Bölge',
    datePublished: '2026-08-25',
    dateModified: '2026-12-03',
    readMinutes: 7,
    image: IMG('photo-1580582932707-520aed937b7b'),
    imageAlt: 'Sarıyer’de dershane sınıfında ders dinleyen öğrenciler',
    relatedServices: [
      { slug: '8-sinif', label: '8. Sınıf LGS Programı' },
      { slug: '12-sinif', label: '12. Sınıf YKS Programı' },
      { slug: 'mezun', label: 'Mezun Programı' },
    ],
    blocks: [
      {
        type: 'p',
        text: 'Sarıyer; Tarabya’dan Maslak’a, Yeniköy’den Bahçeköy’e uzanan geniş bir ilçe. Bu yüzden velilerin dershane araştırması çoğu zaman "en yakın" ile "en uygun" arasında bir tercihe dönüşür. Aşağıdaki yedi kriter, karar verirken neye bakmanız gerektiğini netleştirmek için hazırlandı.',
      },
      { type: 'h2', text: '1. Kurumun Resmî Statüsü' },
      {
        type: 'p',
        text: 'Bugün "dershane" olarak bilinen kurumların resmî adı **özel öğretim kursudur** ve Millî Eğitim Bakanlığı’nın izni ve denetimiyle faaliyet gösterir. Kurumun ruhsatlı olduğunu ve yasal unvanını sorun. (Bu konuyu [dershane ile özel öğretim kursu arasındaki fark](/blog/dershane-ve-ozel-ogretim-kursu-farki) yazımızda ayrıntılı anlattık.)',
      },
      { type: 'h2', text: '2. Sınıf Mevcudu ve Seviye Grupları' },
      {
        type: 'p',
        text: 'Kalabalık sınıflarda öğretmenin her öğrenciye zaman ayırması zorlaşır. Sınıfların seviyeye göre oluşturulup oluşturulmadığını, dönem içinde seviye değişikliği yapılıp yapılmadığını öğrenin.',
      },
      { type: 'h2', text: '3. Öğretmen Kadrosu ve Süreklilik' },
      {
        type: 'p',
        text: 'Yıl ortasında öğretmen değişmesi öğrencinin motivasyonunu ve ders akışını olumsuz etkiler. Öğretmenlerin deneyimini ve kurumda kaç yıldır çalıştıklarını sorun.',
      },
      { type: 'h2', text: '4. Deneme ve Ölçme Sistemi' },
      {
        type: 'p',
        text: 'Düzenli deneme sınavı yapılması tek başına yeterli değildir. Sonuçların konu bazında analiz edilip edilmediği ve bu analizin öğrenciye ve veliye nasıl aktarıldığı belirleyicidir.',
      },
      { type: 'h2', text: '5. Rehberlik ve Danışman Öğretmen' },
      {
        type: 'p',
        text: 'İyi bir kurumda her öğrencinin takibinden sorumlu bir danışman öğretmen bulunur. Ödev takibi, veli bilgilendirmesi ve motivasyon görüşmelerinin ne sıklıkta yapıldığını öğrenin. [Rehberlik hizmetimizin](/rehberlik) nasıl işlediğini buradan inceleyebilirsiniz.',
      },
      { type: 'h2', text: '6. Ek Destek: Soru Çözüm ve Tekrar Dersleri' },
      {
        type: 'p',
        text: 'Anlaşılmayan konular için ayrı tekrar dersleri ve soru çözüm saatleri olup olmadığı, öğrencinin eksiklerini kapatma hızını doğrudan etkiler.',
      },
      { type: 'h2', text: '7. Ulaşım ve Güvenli Ortam' },
      {
        type: 'p',
        text: 'Hafta içi akşam derslerine gidip gelmek, özellikle Boğaz hattı trafiğinde önemli bir konudur. Kurumun konumu, toplu taşıma bağlantıları ve bina güvenliği karar listenizde yer almalı. Tarabya Final, Sarıyer Ferahevler’de Tarabya’ya yürüme mesafesindedir; [konumu Google Haritalar’da görüntüleyebilirsiniz](/contact).',
      },
      { type: 'cta', title: 'Kurumumuzu yerinde görün', text: 'Sınıflarımızı ve öğretmenlerimizi tanımak için ziyaret randevusu alın.' },
      { type: 'h2', text: 'Kontrol Listesi' },
      {
        type: 'ul',
        items: [
          'MEB ruhsatı ve yasal unvan var mı?',
          'Sınıflar seviyeye göre mi oluşturuluyor?',
          'Deneme sonuçları konu bazında analiz ediliyor mu?',
          'Her öğrencinin bir danışman öğretmeni var mı?',
          'Tekrar dersi ve soru çözüm saatleri var mı?',
          'Ulaşım günlük yaşamı zorlamayacak mı?',
        ],
      },
      {
        type: 'p',
        text: 'Semtinize özel bilgi için [hizmet bölgelerimiz](/bolgeler) sayfasına göz atabilirsiniz.',
      },
    ],
    faqs: [
      {
        q: 'Sarıyer’de dershane ücretleri neye göre değişir?',
        a: 'Ücretler; sınıf düzeyi, haftalık ders saati, sınıf mevcudu (standart veya VIP) ve özel ders desteği gibi etkenlere göre değişir. Güncel bilgi için kurumla görüşmeniz en doğrusudur.',
      },
      {
        q: 'Dershaneler kapandı mı, hâlâ dershaneye gidilebilir mi?',
        a: 'Eski dershaneler 2014’teki yasal düzenlemeyle dönüştürüldü. Bugün aynı hizmet, MEB denetimindeki özel öğretim kursları tarafından verilmektedir.',
      },
    ],
  },
  {
    slug: 'dershane-ve-ozel-ogretim-kursu-farki',
    title: 'Dershane mi, Özel Öğretim Kursu mu? Aradaki Fark Nedir?',
    metaTitle: 'Dershane ve Özel Öğretim Kursu Farkı Nedir?',
    description:
      'Dershaneler kapandı mı? Özel öğretim kursu ile eski dershane sistemi arasındaki farklar, MEB denetimi ve veliler için anlamı. Tarabya Final Özel Öğretim Kursu anlatıyor.',
    keywords: ['dershane', 'özel öğretim kursu', 'dershane ile kurs farkı', 'dershaneler kapandı mı', 'Tarabya özel öğretim kursu'],
    category: 'Rehberlik',
    datePublished: '2026-09-15',
    readMinutes: 5,
    image: IMG('photo-1546410531-bb4caa6b424d'),
    imageAlt: 'Özel öğretim kursunda ders yapılan sınıf',
    relatedServices: [
      { slug: '8-sinif', label: '8. Sınıf LGS Programı' },
      { slug: '11-sinif', label: '11. Sınıf YKS Programı' },
    ],
    blocks: [
      {
        type: 'p',
        text: 'Velilerin en sık sorduğu sorulardan biri: "Dershaneler kapanmadı mı?" Kısa cevap: Eski dershane sistemi yasal olarak dönüştürüldü; bugün sınavlara hazırlık hizmeti **özel öğretim kursları** tarafından, Millî Eğitim Bakanlığı’nın izni ve denetimi altında veriliyor.',
      },
      { type: 'h2', text: 'Kısa Tarihçe' },
      {
        type: 'p',
        text: '2014 yılında yapılan yasal düzenlemeyle dershanelerin belirli bir geçiş süreci içinde dönüşmesi öngörüldü. Bu süreçte kurumların bir kısmı özel okula, bir kısmı ise özel öğretim kursuna dönüştü. Günlük dilde "dershane" kelimesi kullanılmaya devam etse de resmî belgelerde ve tabelalarda **özel öğretim kursu** unvanı yer alır.',
      },
      { type: 'h2', text: 'Özel Öğretim Kursu Ne Demek?' },
      {
        type: 'p',
        text: 'Özel öğretim kursları, 5580 sayılı Özel Öğretim Kurumları Kanunu kapsamında açılan ve MEB tarafından ruhsatlandırılan kurumlardır. Ders programları, öğretmenlerin nitelikleri, binanın uygunluğu ve kayıt sözleşmeleri Bakanlığın mevzuatına tabidir.',
      },
      { type: 'h2', text: 'Veliler İçin Ne Değişti?' },
      {
        type: 'ul',
        items: [
          '**Resmî güvence:** Kurum, MEB denetiminde olduğu için kayıt sözleşmesi ve ücret iadesi gibi konular mevzuata bağlıdır.',
          '**Yasal unvan:** Kurumun resmî adı tabelada, sözleşmede ve faturada yer alır. Örneğin kurumumuzun yasal unvanı **Tarabya Final Özel Öğretim Kursu**’dur.',
          '**İçerik aynı, hedef aynı:** LGS ve YKS hazırlığı, seviye grupları, deneme sınavları ve rehberlik hizmeti bu kurumlarda sunulmaya devam eder.',
        ],
      },
      { type: 'h2', text: 'Kayıt Öncesi Nelere Bakmalı?' },
      {
        type: 'ol',
        items: [
          'Kurumun MEB’den alınmış ruhsatı ve yasal unvanı',
          'Kayıt sözleşmesinin yazılı ve ayrıntılı olması',
          'Ders programı, deneme takvimi ve rehberlik hizmetinin açıkça tanımlanması',
          'Kişisel verilerin korunmasıyla ilgili aydınlatma metninin bulunması',
        ],
      },
      {
        type: 'p',
        text: 'Kurumumuzun kişisel verileri nasıl işlediğini [KVKK Aydınlatma Metni](/kvkk-aydinlatma-metni) sayfamızda bulabilirsiniz. Sarıyer’de kurum seçerken diğer kriterler için [Sarıyer’de dershane seçimi](/blog/sariyer-dershane-secimi) yazımıza göz atın.',
      },
      { type: 'cta' },
    ],
    faqs: [
      {
        q: 'Dershaneler kapandı mı?',
        a: 'Eski dershane sistemi 2014’teki yasal düzenlemeyle dönüştürüldü. Bugün sınav hazırlık hizmeti MEB denetimindeki özel öğretim kursları tarafından verilmektedir.',
      },
      {
        q: 'Tarabya Final’in yasal unvanı nedir?',
        a: 'Kurumumuzun yasal unvanı Tarabya Final Özel Öğretim Kursu’dur. Kamuoyunda Tarabya Final Dershanesi olarak da bilinir.',
      },
    ],
  },
  {
    slug: 'tyt-ayt-hazirlik-stratejisi',
    title: 'YKS Hazırlık: TYT ve AYT’ye Birlikte Nasıl Çalışılır?',
    metaTitle: 'YKS Hazırlık Stratejisi: TYT ve AYT Nasıl Çalışılır?',
    description:
      'TYT ve AYT’nin yapısı, soru dağılımı ve 11. ile 12. sınıfta dengeli çalışma stratejisi. YKS’ye hazırlanan öğrenciler için Tarabya Final’den kapsamlı yol haritası.',
    keywords: ['YKS hazırlık', 'TYT AYT çalışma programı', 'TYT hazırlık', 'AYT hazırlık', 'Sarıyer YKS kursu'],
    category: 'YKS',
    datePublished: '2026-10-13',
    readMinutes: 8,
    image: IMG('photo-1522202176988-66273c2fd55f'),
    imageAlt: 'YKS hazırlığında birlikte çalışan lise öğrencileri',
    relatedServices: [
      { slug: '11-sinif', label: '11. Sınıf Programı' },
      { slug: '12-sinif', label: '12. Sınıf YKS Programı' },
      { slug: '12-sinif-vip', label: '12. Sınıf VIP' },
    ],
    blocks: [
      {
        type: 'p',
        text: 'Yükseköğretim Kurumları Sınavı (YKS), üç oturumdan oluşur: **TYT** (Temel Yeterlilik Testi), **AYT** (Alan Yeterlilik Testi) ve dil alanı için **YDT** (Yabancı Dil Testi). Başarılı bir hazırlık, TYT ile AYT’yi birbirinden koparmadan, doğru zamanlamayla çalışmayı gerektirir.',
      },
      { type: 'h2', text: 'TYT ve AYT’nin Yapısı' },
      {
        type: 'table',
        head: ['Oturum', 'Testler', 'Soru', 'Süre'],
        rows: [
          ['TYT', 'Türkçe (40), Sosyal Bilimler (20), Temel Matematik (40), Fen Bilimleri (20)', '120', '165 dk'],
          ['AYT', 'Türk Dili ve Edebiyatı–Sosyal Bilimler-1 (40), Sosyal Bilimler-2 (40), Matematik (40), Fen Bilimleri (40)', '160', '180 dk'],
        ],
      },
      {
        type: 'p',
        text: 'YKS’de **4 yanlış 1 doğruyu götürür.** Öğrenci AYT’de yalnızca kendi puan türüne (SAY, EA, SÖZ) ait testleri çözer.',
      },
      { type: 'h2', text: 'TYT Neden Bu Kadar Önemli?' },
      {
        type: 'p',
        text: 'TYT puanı tüm puan türlerinin hesaplanmasına katılır. Üstelik TYT konuları büyük ölçüde 9. ve 10. sınıf müfredatına dayanır; bu da TYT’nin erken başlayan öğrenciye ciddi avantaj sağladığı anlamına gelir.',
      },
      { type: 'h2', text: '11. Sınıf: Temeli Sağlamlaştırma Yılı' },
      {
        type: 'ul',
        items: [
          'TYT Matematik ve Türkçe’de temel konuları bitirin; paragraf ve problem çözümünü günlük alışkanlık haline getirin.',
          'Okulda işlenen AYT konularını aynı hafta içinde tekrar edin.',
          'Ayda bir TYT denemesiyle seviyenizi takip edin.',
        ],
      },
      {
        type: 'p',
        text: '11. sınıfta yapılandırılmış bir program için [11. Sınıf programımızı](/services/11-sinif) inceleyebilirsiniz.',
      },
      { type: 'h2', text: '12. Sınıf: Dönem Dönem Strateji' },
      { type: 'h3', text: 'Eylül – Ocak' },
      {
        type: 'p',
        text: 'AYT konularını tamamlamaya odaklanın; TYT’yi haftalık denemelerle sıcak tutun. Bu dönemde çalışma süresinin yaklaşık %60’ı AYT’ye, %40’ı TYT’ye ayrılabilir.',
      },
      { type: 'h3', text: 'Şubat – Nisan' },
      {
        type: 'p',
        text: 'Konu eksiklerini kapatın, deneme sayısını artırın. Her hafta en az bir TYT ve bir AYT denemesi çözün ve analiz edin.',
      },
      { type: 'h3', text: 'Mayıs – Sınav' },
      {
        type: 'p',
        text: 'Gerçek sınav saatlerinde ard arda TYT ve AYT denemeleri çözerek sınav gününün temposuna alışın. Yeni kaynak almak yerine yanlış defterinize ve özetlerinize dönün.',
      },
      { type: 'cta', title: 'YKS hedefinizi birlikte planlayalım', text: 'Hedef bölüm ve mevcut netlerinize göre size özel çalışma planı için ön görüşme alın.' },
      { type: 'h2', text: 'Sık Yapılan 4 Hata' },
      {
        type: 'ol',
        items: [
          'TYT’yi "kolay" diye son aylara bırakmak',
          'Deneme çözüp analiz yapmamak',
          'Çok fazla kaynakla dağılmak',
          'Uyku ve dinlenmeyi ihmal etmek',
        ],
      },
      {
        type: 'p',
        text: 'Mezun öğrenciyseniz [mezun YKS hazırlık](/blog/mezun-yks-hazirlik) yazımız size özel öneriler içeriyor.',
      },
    ],
    faqs: [
      { q: 'YKS’de kaç yanlış bir doğruyu götürür?', a: 'YKS’nin tüm oturumlarında 4 yanlış cevap 1 doğru cevabı götürür.' },
      {
        q: 'YKS hazırlığına ne zaman başlanmalı?',
        a: 'TYT konuları 9. ve 10. sınıf müfredatına dayandığı için 11. sınıfta düzenli hazırlığa başlamak ideal kabul edilir. 12. sınıfta başlayan öğrenciler de planlı bir programla hedefe ulaşabilir.',
      },
      {
        q: '12. sınıfta TYT’ye mi AYT’ye mi ağırlık verilmeli?',
        a: 'Dönemin ilk yarısında AYT konularını bitirmeye ağırlık verip TYT’yi düzenli denemelerle canlı tutmak, ikinci yarıda ise iki sınavı dengeli çalışmak genellikle en verimli yaklaşımdır.',
      },
    ],
  },
  {
    slug: 'mezun-yks-hazirlik',
    title: 'Mezun Öğrenciler İçin YKS Hazırlık Rehberi: İkinci Yılı Verimli Geçirmek',
    metaTitle: 'Mezun YKS Hazırlık Rehberi: İkinci Yıl Nasıl Verimli Geçer?',
    description:
      'Mezun olarak YKS’ye yeniden hazırlanırken motivasyon, günlük rutin, deneme stratejisi ve kurum seçimi. Sarıyer’de mezun programı arayan öğrenciler için rehber.',
    keywords: ['mezun YKS hazırlık', 'mezun programı', 'mezun dershane Sarıyer', 'YKS’ye tekrar hazırlanmak'],
    category: 'YKS',
    datePublished: '2026-11-10',
    readMinutes: 6,
    image: IMG('photo-1491438590914-bb4caa6b424d'),
    imageAlt: 'Mezun öğrenci YKS için kütüphanede çalışıyor',
    relatedServices: [
      { slug: 'mezun', label: 'Mezun Programı' },
      { slug: 'deneme-kulubu', label: 'Deneme Kulübü' },
    ],
    blocks: [
      {
        type: 'p',
        text: 'YKS’ye ikinci kez hazırlanmak bir başarısızlık değil, hedefe daha donanımlı ilerlemek için bilinçli bir karardır. Mezun öğrencinin en büyük avantajı, okul yükü olmadan **tüm zamanını sınava ayırabilmesidir**; en büyük riski ise bu zamanın yapısız kalmasıdır.',
      },
      { type: 'h2', text: 'Önce Geçen Yılı Dürüstçe Analiz Edin' },
      {
        type: 'ul',
        items: [
          'Hangi testte beklentinin altında kaldınız?',
          'Sorun bilgi eksikliği mi, süre yönetimi mi, sınav kaygısı mı?',
          'Deneme netleriniz ile sınav netiniz arasında büyük fark var mıydı?',
        ],
      },
      {
        type: 'p',
        text: 'Bu soruların cevabı, yeni yılın planını belirler. Sorun kaygıysa [sınav kaygısı](/blog/sinav-kaygisi-ile-basa-cikma) yazımız yardımcı olacaktır.',
      },
      { type: 'h2', text: 'Okul Günü Gibi Bir Rutin Kurun' },
      {
        type: 'p',
        text: 'Mezun öğrencinin en çok ihtiyaç duyduğu şey yapıdır. Her gün aynı saatte kalkmak, belirli saatlerde ders ve deneme yapmak, akşamları dinlenmek motivasyonu korur. Kurs programı bu rutinin omurgasını oluşturur.',
      },
      { type: 'h2', text: 'Örnek Günlük Akış' },
      {
        type: 'table',
        head: ['Saat', 'Etkinlik'],
        rows: [
          ['08:30 – 12:30', 'Kurs dersleri veya konu çalışması'],
          ['12:30 – 13:30', 'Öğle arası'],
          ['13:30 – 16:30', 'Soru çözümü (TYT/AYT dönüşümlü)'],
          ['16:30 – 17:30', 'Spor veya yürüyüş'],
          ['17:30 – 19:30', 'Yanlış analizi ve tekrar'],
          ['Akşam', 'Serbest zaman, erken uyku'],
        ],
      },
      { type: 'h2', text: 'Deneme Stratejisi' },
      {
        type: 'p',
        text: 'Mezun öğrenciler konuları daha önce gördükleri için denemelere erken başlayabilir. Ekim ayından itibaren haftada bir TYT, ocaktan itibaren haftada bir TYT ve bir AYT denemesi önerilir. [Deneme Kulübü](/services/deneme-kulubu) düzenli deneme ve birebir analiz sunar.',
      },
      { type: 'h2', text: 'Kurum Seçerken' },
      {
        type: 'p',
        text: 'Mezun öğrenciler için ayrı sınıf, esnek program ve bireysel takip sunan bir kurum seçin. Lise öğrencileriyle aynı tempoda ilerlemek mezun öğrencinin ihtiyaçlarını karşılamayabilir. [Mezun programımız](/services/mezun) bu ihtiyaca göre tasarlanmıştır.',
      },
      { type: 'cta', title: 'Mezun programı için ön görüşme', text: 'Geçen yılki sonuçlarınızı birlikte inceleyip yeni yıl için gerçekçi bir hedef belirleyelim.' },
    ],
    faqs: [
      {
        q: 'Mezun olarak YKS’ye hazırlanmak dezavantaj mı?',
        a: 'Hayır. Mezun öğrenciler okul yükü olmadan tüm zamanlarını sınava ayırabilir. Doğru bir rutinle bu önemli bir avantaja dönüşür.',
      },
      {
        q: 'Mezun öğrenciler kursa ne zaman başlamalı?',
        a: 'Sonuçların açıklanmasının ardından kısa bir dinlenme sonrası, en geç eylül ayında düzenli programa başlamak önerilir.',
      },
    ],
  },
  {
    slug: 'ozel-ders-mi-kurs-mu',
    title: 'Özel Ders mi, Kurs mu? Öğrenciniz İçin Doğru Seçim Nasıl Yapılır?',
    metaTitle: 'Özel Ders mi Kurs mu? Doğru Seçim İçin Rehber',
    description:
      'Özel ders ile grup kursu arasında nasıl seçim yapılır? Avantajlar, dezavantajlar, hangi öğrenciye hangisinin uygun olduğu ve ikisini birleştiren VIP özel dersli programlar.',
    keywords: ['özel ders', 'özel ders mi kurs mu', 'Sarıyer özel ders', 'Tarabya özel ders', 'birebir ders'],
    category: 'Rehberlik',
    datePublished: '2026-11-24',
    readMinutes: 5,
    image: IMG('photo-1516321318423-f06f85e504b3'),
    imageAlt: 'Öğretmen öğrenciye birebir özel ders veriyor',
    relatedServices: [
      { slug: 'ozel-ders', label: 'Birebir Özel Ders' },
      { slug: '8-sinif-vip-ozel-dersli', label: '8. Sınıf VIP Özel Dersli' },
      { slug: '12-sinif-vip', label: '12. Sınıf VIP' },
    ],
    blocks: [
      {
        type: 'p',
        text: 'Velilerin önündeki en yaygın ikilemlerden biri: Öğrenci bir kursa mı gitmeli, yoksa birebir özel ders mi almalı? Doğru cevap öğrencinin seviyesine, çalışma alışkanlığına ve hedefine göre değişir.',
      },
      { type: 'h2', text: 'Kursun Avantajları' },
      {
        type: 'ul',
        items: [
          'Tüm dersleri kapsayan bütünlüklü program',
          'Düzenli deneme sınavları ve Türkiye geneli kıyaslama',
          'Akranlarla birlikte çalışmanın getirdiği motivasyon ve rekabet',
          'Rehberlik ve danışman öğretmen takibi',
        ],
      },
      { type: 'h2', text: 'Özel Dersin Avantajları' },
      {
        type: 'ul',
        items: [
          'Tamamen öğrencinin hızına göre ilerleme',
          'Belirli bir dersteki ciddi eksiklerin kısa sürede kapatılması',
          'Soru sormaktan çekinen öğrenciler için rahat ortam',
          'Esnek ders saatleri',
        ],
      },
      { type: 'h2', text: 'Hangi Öğrenciye Hangisi?' },
      {
        type: 'table',
        head: ['Durum', 'Öneri'],
        rows: [
          ['Genel seviye iyi, düzen ve deneme ihtiyacı var', 'Kurs'],
          ['Tek bir derste belirgin eksik var', 'Kurs + o derste özel ders'],
          ['Birden fazla derste ciddi eksik, motivasyon düşük', 'Özel dersli VIP program'],
          ['Üst düzey hedef (ilk %1 dilim), ince ayar gerekiyor', 'VIP sınıf + hedefli özel ders'],
        ],
      },
      { type: 'h2', text: 'İki Yaklaşımı Birleştirmek: VIP Özel Dersli Programlar' },
      {
        type: 'p',
        text: 'Kurumumuzda, kurs programının bütünlüğünü birebir dersin esnekliğiyle birleştiren programlar bulunur. Örneğin [8. Sınıf VIP Özel Dersli programı](/services/8-sinif-vip-ozel-dersli), küçük sınıf düzenine ek olarak öğrencinin ihtiyaç duyduğu derslerde birebir ders saatleri içerir. Yalnızca belirli bir derste destek isteyen öğrenciler için [birebir özel ders](/services/ozel-ders) seçeneği de mevcuttur.',
      },
      { type: 'cta' },
    ],
    faqs: [
      {
        q: 'Özel ders tek başına LGS veya YKS için yeterli mi?',
        a: 'Bazı öğrenciler için yeterli olabilir; ancak deneme sınavları, akran kıyaslaması ve bütünlüklü program açısından kursla desteklenmesi genellikle daha iyi sonuç verir.',
      },
      {
        q: 'Sarıyer’de özel ders kurumda mı evde mi alınmalı?',
        a: 'Kurumda alınan özel ders, öğrencinin ders programı ve deneme sonuçlarıyla birlikte takip edilebildiği için daha bütünlüklü bir destek sağlar.',
      },
    ],
  },
];
