import type { BlogPost } from './types';

const IMG = (id: string) => `https://images.unsplash.com/${id}?w=1400&q=80`;

export const lgsPosts: BlogPost[] = [
  {
    slug: 'lgs-hazirlik-rehberi',
    title: 'LGS Hazırlık Rehberi: 8. Sınıfta Adım Adım Başarı Planı',
    metaTitle: 'LGS Hazırlık Rehberi 2027: Adım Adım Başarı Planı',
    description:
      'LGS hazırlığına ne zaman başlanmalı, hangi derse ne kadar zaman ayrılmalı, deneme sınavları nasıl kullanılmalı? Sarıyer Tarabya Final rehber öğretmenlerinden kapsamlı LGS hazırlık rehberi.',
    keywords: ['LGS hazırlık', 'LGS nasıl hazırlanılır', 'LGS çalışma planı', 'LGS kursu', 'Sarıyer LGS kursu'],
    category: 'LGS',
    datePublished: '2026-09-08',
    dateModified: '2026-12-03',
    readMinutes: 8,
    image: IMG('photo-1509062522246-3755977927d7'),
    imageAlt: 'LGS hazırlık sürecinde ders çalışan 8. sınıf öğrencisi',
    relatedServices: [
      { slug: '8-sinif', label: '8. Sınıf LGS Programı' },
      { slug: '8-sinif-vip', label: '8. Sınıf VIP' },
      { slug: 'deneme-kulubu', label: 'Deneme Kulübü' },
    ],
    blocks: [
      {
        type: 'p',
        text: 'Liselere Geçiş Sistemi (LGS), öğrencinin önümüzdeki dört yılını geçireceği okulu belirleyen, dolayısıyla üniversite hedefini de doğrudan etkileyen bir sınavdır. İyi haber şu: LGS, **müfredata tam bağlı** ve soru tarzı öngörülebilir bir sınavdır. Doğru planlanmış bir yıl, öğrencinin potansiyelini puana dönüştürmek için fazlasıyla yeterlidir.',
      },
      {
        type: 'p',
        text: 'Bu rehberde, [Tarabya Final Dershanesi](/about) rehberlik ekibinin her yıl 8. sınıf öğrencileriyle uyguladığı hazırlık modelini adım adım paylaşıyoruz.',
      },
      { type: 'h2', text: 'LGS Nasıl Bir Sınav? Kısa Hatırlatma' },
      {
        type: 'p',
        text: 'LGS iki oturumdan oluşur ve toplam **90 soru** sorulur. Sorular 8. sınıf müfredatından gelir; yanlış cevaplar doğru sayısını etkiler (3 yanlış 1 doğruyu götürür).',
      },
      {
        type: 'table',
        head: ['Oturum', 'Dersler', 'Soru Sayısı', 'Süre'],
        rows: [
          ['Sözel', 'Türkçe (20), T.C. İnkılap Tarihi (10), Din Kültürü (10), Yabancı Dil (10)', '50', '75 dk'],
          ['Sayısal', 'Matematik (20), Fen Bilimleri (20)', '40', '80 dk'],
        ],
      },
      {
        type: 'p',
        text: 'Puan hesabında Türkçe, Matematik ve Fen Bilimleri derslerinin ağırlığı diğer derslerin dört katıdır. Bu nedenle bu üç ders, hazırlık planının omurgasını oluşturmalıdır. Ayrıntılar için [LGS puan hesaplama](/blog/lgs-puan-hesaplama) yazımıza göz atabilirsiniz.',
      },
      { type: 'h2', text: 'LGS Hazırlığına Ne Zaman Başlanmalı?' },
      {
        type: 'p',
        text: 'İdeal başlangıç **7. sınıfın ikinci dönemidir.** Bu dönemde 7. sınıf konularındaki eksikleri kapatan öğrenci, 8. sınıfa yükü hafiflemiş olarak başlar. Ancak 8. sınıfın Eylül ayında başlayan bir öğrenci de disiplinli bir programla hedefine ulaşabilir; önemli olan başlangıç tarihi değil, **düzenli ve ölçülebilir** çalışmadır.',
      },
      { type: 'h2', text: 'Dönem Dönem LGS Hazırlık Planı' },
      { type: 'h3', text: 'Eylül – Aralık: Konu Hâkimiyeti' },
      {
        type: 'ul',
        items: [
          'Okulda işlenen konuyu aynı hafta içinde kursta pekiştirin; konu birikmesine izin vermeyin.',
          'Her konu sonunda en az 40–60 soruluk yaprak test çözün.',
          'Ayda iki deneme sınavı yeterlidir; bu dönemde amaç puan değil, eksik tespitidir.',
        ],
      },
      { type: 'h3', text: 'Ocak – Mart: Soru Bankası ve Hız' },
      {
        type: 'ul',
        items: [
          'Yarıyıl tatilini 7. sınıf konularının tekrarı için kullanın.',
          'Deneme sıklığını haftada bire çıkarın ve her denemenin ardından mutlaka analiz yapın.',
          'Paragraf ve yeni nesil matematik sorularında süre tutarak çalışın.',
        ],
      },
      { type: 'h3', text: 'Nisan – Sınav: Deneme Kampı ve Tekrar' },
      {
        type: 'ul',
        items: [
          'Haftada iki deneme, gerçek sınav saatlerinde ve gerçek sürelerle.',
          'Yanlış defterini düzenli tekrar edin; yeni konu öğrenmek yerine eksik kapatın.',
          'Uyku saatini sınav gününe göre ayarlayın; son haftada yoğunluğu azaltın.',
        ],
      },
      { type: 'cta', title: 'Öğrencinizin şu anki seviyesini öğrenin', text: 'Ücretsiz seviye belirleme görüşmesinde güçlü ve zayıf konuları birlikte çıkaralım.' },
      { type: 'h2', text: 'Ders Ders LGS Çalışma Önerileri' },
      { type: 'h3', text: 'Türkçe' },
      {
        type: 'p',
        text: 'Her gün en az 20 paragraf sorusu çözmek, Türkçe netini en hızlı artıran alışkanlıktır. Kitap okumayı ihmal etmeyin; okuma hızı sınavın her oturumunda avantaj sağlar.',
      },
      { type: 'h3', text: 'Matematik' },
      {
        type: 'p',
        text: 'Yeni nesil sorular uzun metin ve grafik içerir. Önce konunun temel işlemlerini otomatikleştirin, ardından yeni nesil sorulara geçin. Yanlış yapılan soruyu bir hafta sonra tekrar çözmek kalıcılığı artırır.',
      },
      { type: 'h3', text: 'Fen Bilimleri' },
      {
        type: 'p',
        text: 'Fen soruları büyük ölçüde deney, tablo ve grafik yorumlamaya dayanır. Konu özetini kendi cümlelerinizle çıkarmak ve deney düzeneklerini çizerek çalışmak çok etkilidir.',
      },
      { type: 'h3', text: 'İnkılap Tarihi, Din Kültürü ve İngilizce' },
      {
        type: 'p',
        text: 'Bu derslerin katsayısı düşük olsa da net farkı sıralamayı belirgin biçimde değiştirir. Kısa ve sık tekrar en iyi yöntemdir: günde 15–20 dakikalık çalışmalar yeterlidir.',
      },
      { type: 'h2', text: 'Deneme Sınavlarını Doğru Kullanmak' },
      {
        type: 'p',
        text: 'Deneme sınavı, ancak arkasından analiz geliyorsa işe yarar. Her denemeden sonra yanlışları üç gruba ayırın: **bilgi eksiği, dikkat hatası, süre yetmemesi.** Her grubun çözümü farklıdır. Düzenli deneme ve birebir analiz için [Deneme Kulübü](/services/deneme-kulubu) programımızı inceleyebilirsiniz.',
      },
      { type: 'h2', text: 'Velilere Not' },
      {
        type: 'p',
        text: 'LGS sürecinde öğrencinin en büyük ihtiyacı sakin ve tutarlı bir ortamdır. Deneme sonuçlarını tek tek değil, **eğilim** olarak değerlendirin. Sınav kaygısı yaşayan öğrenciler için [sınav kaygısıyla başa çıkma](/blog/sinav-kaygisi-ile-basa-cikma) yazımız yol gösterici olacaktır.',
      },
    ],
    faqs: [
      {
        q: 'LGS hazırlığına 8. sınıfta başlamak geç mi?',
        a: 'Hayır. 8. sınıfın başında düzenli bir programa başlayan öğrenci, 7. sınıf eksiklerini yarıyıl tatilinde kapatarak hedefine ulaşabilir. Önemli olan düzenli ve ölçülebilir çalışmaktır.',
      },
      {
        q: 'LGS için günde kaç saat ders çalışılmalı?',
        a: 'Okul ve kurs dışında hafta içi günde 2–3 saat, hafta sonu 4–5 saat verimli çalışma çoğu öğrenci için yeterlidir. Süreden çok, çözülen soru sayısı ve yapılan analiz önemlidir.',
      },
      {
        q: 'LGS için ayda kaç deneme çözülmeli?',
        a: 'Eylül–Aralık arasında ayda 2, Ocak–Mart arasında haftada 1, Nisan’dan sınava kadar haftada 2 deneme çoğu öğrenci için idealdir.',
      },
    ],
  },
  {
    slug: 'lgs-puan-hesaplama',
    title: 'LGS Puan Hesaplama: Net, Katsayı ve Yüzdelik Dilim Nasıl Çalışır?',
    metaTitle: 'LGS Puan Hesaplama: Net, Katsayı ve Yüzdelik Dilim',
    description:
      'LGS puanı nasıl hesaplanır? Net hesaplama, ders katsayıları, standart puan ve yüzdelik dilim mantığını örneklerle anlatıyoruz. Hangi derste kaç net daha fazla puan getirir?',
    keywords: ['LGS puan hesaplama', 'LGS net hesaplama', 'LGS katsayıları', 'LGS yüzdelik dilim'],
    category: 'LGS',
    datePublished: '2026-09-22',
    readMinutes: 6,
    image: IMG('photo-1456513080510-7bf3a84b82f8'),
    imageAlt: 'LGS puan hesaplaması için hesap makinesi ve defter',
    relatedServices: [
      { slug: '8-sinif', label: '8. Sınıf LGS Programı' },
      { slug: 'deneme-kulubu', label: 'Deneme Kulübü' },
    ],
    blocks: [
      {
        type: 'p',
        text: 'Deneme sonuçlarını doğru yorumlamak için LGS puanının nasıl oluştuğunu bilmek gerekir. Bu yazıda net hesaplamadan yüzdelik dilime kadar tüm adımları sade bir dille anlatıyoruz.',
      },
      { type: 'h2', text: '1. Adım: Net Hesaplama' },
      {
        type: 'p',
        text: 'LGS’de **3 yanlış cevap 1 doğru cevabı götürür.** Net sayısı şu şekilde bulunur: Net = Doğru − (Yanlış ÷ 3). Boş bırakılan soru neti etkilemez.',
      },
      {
        type: 'p',
        text: 'Örnek: Matematikte 15 doğru, 3 yanlış, 2 boş yapan öğrencinin neti 15 − 1 = **14 net** olur.',
      },
      { type: 'h2', text: '2. Adım: Ders Katsayıları' },
      {
        type: 'table',
        head: ['Ders', 'Soru Sayısı', 'Ağırlık'],
        rows: [
          ['Türkçe', '20', '4'],
          ['Matematik', '20', '4'],
          ['Fen Bilimleri', '20', '4'],
          ['T.C. İnkılap Tarihi ve Atatürkçülük', '10', '1'],
          ['Din Kültürü ve Ahlak Bilgisi', '10', '1'],
          ['Yabancı Dil', '10', '1'],
        ],
      },
      {
        type: 'p',
        text: 'Tabloya göre Türkçe, Matematik veya Fen’de kazanılan **1 net**, katsayısı 1 olan derslerdeki 1 netin yaklaşık dört katı etki yapar. Ancak katsayısı düşük derslerde soru az olduğu için bu dersler hızlı tamamlanabilir; tam net yapmak sıralamada fark yaratır.',
      },
      { type: 'h2', text: '3. Adım: Standart Puan ve 100–500 Ölçeği' },
      {
        type: 'p',
        text: 'MEB, ham netleri doğrudan toplamaz. Her ders için o yıl sınava giren tüm öğrencilerin ortalaması ve dağılımı dikkate alınarak **standart puan** hesaplanır; ardından ağırlıklar uygulanarak 100 ile 500 arasında bir merkezi sınav puanı elde edilir. Bu yüzden aynı net sayısı, sınavın zorluğuna göre farklı yıllarda farklı puana karşılık gelebilir.',
      },
      {
        type: 'p',
        text: 'Pratik sonuç şudur: **Herkesin zorlandığı bir derste yapılan net, kolay bir derste yapılan netten daha değerlidir.** Deneme sınavlarındaki puan tahminleri bu nedenle yaklaşık değerlerdir.',
      },
      { type: 'h2', text: '4. Adım: Yüzdelik Dilim' },
      {
        type: 'p',
        text: 'Yerleştirme puana göre değil, **yüzdelik dilime** göre düşünülmelidir. Yüzdelik dilim, öğrencinin Türkiye genelinde sınava girenler arasında hangi dilimde yer aldığını gösterir. Nitelikli liseler her yıl taban puan ve yüzdelik dilimle ilan edilir; tercih yaparken önceki yılların yüzdelik dilimlerini karşılaştırmak daha sağlıklı sonuç verir.',
      },
      { type: 'cta' },
      { type: 'h2', text: 'Puanı En Hızlı Artıran Strateji' },
      {
        type: 'ol',
        items: [
          'Deneme sonuçlarında **boş** bıraktığınız soruları inceleyin: Bilip de süre yetmediği için boş kalanlar en kolay kazanılacak netlerdir.',
          'Katsayısı 4 olan üç dersteki yanlış oranını düşürün; tahmini işaretlemelerden kaçının.',
          'İnkılap, Din ve İngilizce’de tam nete yakın sonuç hedefleyin; bu dersler kısa sürede toparlanır.',
        ],
      },
      {
        type: 'p',
        text: 'Tercih aşamasında okul seçimini kolaylaştırmak için [LGS tercih rehberi](/blog/lgs-tercih-rehberi) yazımıza da göz atın.',
      },
    ],
    faqs: [
      { q: 'LGS’de kaç yanlış bir doğruyu götürür?', a: 'LGS’de 3 yanlış cevap 1 doğru cevabı götürür. Boş bırakılan sorular neti etkilemez.' },
      { q: 'LGS’de en yüksek puan kaçtır?', a: 'LGS puanı 100 ile 500 arasında hesaplanır. Tüm soruları doğru cevaplayan öğrenci 500 puan alır.' },
      {
        q: 'Aynı net her yıl aynı puanı mı getirir?',
        a: 'Hayır. Puan, her dersin o yılki ortalaması ve dağılımı dikkate alınarak standart puanla hesaplandığı için aynı net farklı yıllarda farklı puana karşılık gelebilir.',
      },
    ],
  },
  {
    slug: 'lgs-tercih-rehberi',
    title: 'LGS Tercih Rehberi: Nitelikli Lise Seçerken Dikkat Edilecek 7 Nokta',
    metaTitle: 'LGS Tercih Rehberi: Nitelikli Lise Seçimi İçin 7 İpucu',
    description:
      'LGS tercih döneminde yüzdelik dilim, okul türü, yabancı dil eğitimi ve ulaşım gibi kriterleri nasıl değerlendirmelisiniz? Sarıyer ve İstanbul’daki veliler için LGS tercih rehberi.',
    keywords: ['LGS tercih', 'LGS tercih rehberi', 'nitelikli liseler', 'Sarıyer lise tercihi', 'LGS tercih danışmanlığı'],
    category: 'LGS',
    datePublished: '2026-10-06',
    readMinutes: 7,
    image: IMG('photo-1523050854058-8df90110c9f1'),
    imageAlt: 'LGS tercih sonrası lise binası önünde öğrenciler',
    relatedServices: [
      { slug: '8-sinif', label: '8. Sınıf LGS Programı' },
      { slug: '8-sinif-vip-ozel-dersli', label: '8. Sınıf VIP Özel Dersli' },
    ],
    blocks: [
      {
        type: 'p',
        text: 'LGS sonuçları açıklandıktan sonra birkaç gün içinde verilecek tercih kararı, sınav kadar önemlidir. Aynı puanla çok farklı okullara yerleşmek mümkündür. Bu rehber, tercih listesini oluştururken dikkat etmeniz gereken noktaları özetler.',
      },
      { type: 'h2', text: '1. Puanla Değil, Yüzdelik Dilimle Düşünün' },
      {
        type: 'p',
        text: 'Okulların taban puanları sınavın zorluğuna göre yıldan yıla değişir. **Yüzdelik dilim** ise çok daha istikrarlıdır. Hedef okulların son üç yıllık yüzdelik dilimlerini yan yana koyarak öğrencinizin diliminin nereye denk geldiğini görün.',
      },
      { type: 'h2', text: '2. Listeyi Üç Gruba Ayırın' },
      {
        type: 'ul',
        items: [
          '**Hayal okullar:** Öğrencinin diliminin biraz üzerindeki okullar.',
          '**Gerçekçi okullar:** Dilimiyle uyumlu, yerleşme olasılığı yüksek okullar.',
          '**Güvenli okullar:** Diliminin altında kalan, yerleşmenin neredeyse kesin olduğu okullar.',
        ],
      },
      {
        type: 'p',
        text: 'Yerleştirme, tercih sırasına ve puan üstünlüğüne göre yapılır. Bu yüzden listeyi her zaman en çok istenen okuldan başlayarak sıralayın; güvenli seçenekleri sona koymak, hayal okullarınızdan hiçbirini riske atmaz.',
      },
      { type: 'h2', text: '3. Okul Türünü Öğrencinin Hedefiyle Eşleştirin' },
      {
        type: 'p',
        text: 'Fen liseleri, Anadolu liseleri, sosyal bilimler liseleri ve proje okulları farklı hedeflere hizmet eder. Sayısal alanda güçlü ve araştırmayı seven bir öğrenci için fen lisesi uygun olabilirken, dil ve sosyal alanda güçlü bir öğrenci için yabancı dil ağırlıklı bir Anadolu lisesi daha doğru tercih olabilir.',
      },
      { type: 'h2', text: '4. Hazırlık Sınıfı ve Yabancı Dil' },
      {
        type: 'p',
        text: 'Hazırlık sınıfı bulunan okullar beş yıllık eğitim verir. İstanbul’da Galatasaray Lisesi, İstanbul Erkek Lisesi ve Kabataş Erkek Lisesi gibi köklü okullar yabancı dil eğitimleriyle bilinir. Hazırlık yılının öğrencinin üniversite planıyla nasıl örtüştüğünü önceden değerlendirin.',
      },
      { type: 'h2', text: '5. Ulaşımı Hafife Almayın' },
      {
        type: 'p',
        text: 'Sarıyer’de yaşayan bir öğrenci için Boğaz hattı trafiği günlük yaşamı ciddi biçimde etkiler. Her gün iki saat yolda geçirmek, dört yıl boyunca ders ve dinlenme zamanından çalınan önemli bir süredir. Servis imkânı ve toplu taşıma bağlantılarını mutlaka kontrol edin.',
      },
      { type: 'h2', text: '6. Okulun Üniversite Yerleştirme Başarısına Bakın' },
      {
        type: 'p',
        text: 'Lise seçimi aslında üniversite hedefinin ilk adımıdır. Okulların YKS yerleştirme sonuçlarını, rehberlik servisinin işleyişini ve kulüp/proje olanaklarını araştırın.',
      },
      { type: 'h2', text: '7. Öğrencinin Fikrini Alın' },
      {
        type: 'p',
        text: 'Dört yıl boyunca okula gidecek olan öğrencidir. Açık kapı günlerine katılmak ve okulda okuyan öğrencilerle konuşmak, kâğıt üzerindeki verilerin göstermediği atmosferi anlamanızı sağlar.',
      },
      { type: 'cta', title: 'Birebir tercih danışmanlığı', text: 'Tarabya Final rehberlik ekibi, LGS sonuçlarından sonra öğrencinize özel tercih listesi hazırlamanıza yardımcı olur.' },
      {
        type: 'p',
        text: 'Puan ve dilim hesaplarını daha iyi anlamak için [LGS puan hesaplama](/blog/lgs-puan-hesaplama) yazımızı okuyabilirsiniz.',
      },
    ],
    faqs: [
      {
        q: 'LGS tercihlerinde puan mı yüzdelik dilim mi önemli?',
        a: 'Tercih yaparken yüzdelik dilim daha güvenilir bir göstergedir, çünkü taban puanlar sınavın zorluğuna göre yıldan yıla değişir.',
      },
      {
        q: 'LGS tercih listesi nasıl sıralanmalı?',
        a: 'Liste her zaman en çok istenen okuldan başlayarak sıralanmalıdır. Güvenli okullar sona konur; bu, üstteki tercihlere yerleşme şansını azaltmaz.',
      },
    ],
  },
  {
    slug: '8-sinif-haftalik-calisma-programi',
    title: '8. Sınıf Haftalık Çalışma Programı: Örnek LGS Ders Planı',
    metaTitle: '8. Sınıf Haftalık Çalışma Programı (Örnek LGS Planı)',
    description:
      'Okul, kurs ve ev çalışmasını dengeleyen örnek 8. sınıf haftalık çalışma programı. Hangi gün hangi derse çalışılmalı, kaç soru çözülmeli? Hemen uygulayabileceğiniz LGS ders planı.',
    keywords: ['8. sınıf çalışma programı', 'LGS haftalık program', 'LGS ders planı', '8. sınıf ders çalışma'],
    category: 'LGS',
    datePublished: '2026-10-20',
    readMinutes: 6,
    image: IMG('photo-1434030216411-0b793f4b4173'),
    imageAlt: 'Haftalık LGS çalışma programını planlayan öğrenci',
    relatedServices: [
      { slug: '8-sinif', label: '8. Sınıf LGS Programı' },
      { slug: 'ozel-ders', label: 'Birebir Özel Ders' },
    ],
    blocks: [
      {
        type: 'p',
        text: '8. sınıf öğrencisinin haftası okul, kurs, ödev ve sosyal hayat arasında paylaşılır. İyi bir çalışma programı, bu yoğunluğu öğrenciyi yormadan yönetmeyi sağlar. Aşağıdaki örnek, [8. Sınıf programımıza](/services/8-sinif) katılan öğrencilerle birlikte geliştirdiğimiz bir şablondur; öğrencinin okul saatlerine göre uyarlanabilir.',
      },
      { type: 'h2', text: 'İyi Bir Programın 4 Kuralı' },
      {
        type: 'ol',
        items: [
          '**Gerçekçi olun:** İlk haftadan günde 5 saat planlamak, ikinci haftada programın terk edilmesine yol açar.',
          '**Çalışmayı bloklara bölün:** 40 dakika çalışma, 10 dakika mola en verimli düzenlerden biridir.',
          '**Her gün paragraf ve matematik:** Bu iki alan düzenli tekrar ister.',
          '**Bir gün boşluk bırakın:** Telafi ve dinlenme için haftada bir yarım gün serbest kalmalıdır.',
        ],
      },
      { type: 'h2', text: 'Örnek Haftalık Program (Hafta İçi Okul Sonrası)' },
      {
        type: 'table',
        head: ['Gün', '1. Blok (40 dk)', '2. Blok (40 dk)', '3. Blok (40 dk)'],
        rows: [
          ['Pazartesi', 'Matematik konu tekrarı', 'Matematik 30 soru', '20 paragraf'],
          ['Salı', 'Fen konu tekrarı', 'Fen 30 soru', 'İngilizce kelime + 10 soru'],
          ['Çarşamba', 'Kurs dersi', 'Kurs dersi', '20 paragraf'],
          ['Perşembe', 'Türkçe dil bilgisi', 'Matematik yeni nesil 20 soru', 'İnkılap Tarihi 15 soru'],
          ['Cuma', 'Soru çözüm günü / yanlış defteri', 'Fen yeni nesil 20 soru', 'Din Kültürü 15 soru'],
        ],
      },
      { type: 'h2', text: 'Hafta Sonu' },
      {
        type: 'p',
        text: 'Cumartesi ve pazar günleri kurs derslerinin yanında haftada bir **tam deneme** çözülmesi ve aynı gün analiz edilmesi önerilir. Deneme analizi; yanlış ve boşların konu bazında listelenmesi ve bir sonraki haftanın programına eklenmesi demektir.',
      },
      { type: 'cta' },
      { type: 'h2', text: 'Programı Takip Etmenin Püf Noktaları' },
      {
        type: 'ul',
        items: [
          'Programı buzdolabı gibi herkesin göreceği bir yere asın; tamamlanan blokları işaretleyin.',
          'Telefonu çalışma bloğu boyunca başka bir odada bırakın.',
          'Haftalık soru hedefini gün sonunda değil, hafta sonunda değerlendirin; bir günün aksaması programın bozulduğu anlamına gelmez.',
          'İki haftada bir programı danışman öğretmeninizle gözden geçirin.',
        ],
      },
      {
        type: 'p',
        text: 'Programın bütün yıla nasıl yayılacağını görmek için [LGS hazırlık rehberi](/blog/lgs-hazirlik-rehberi) yazımızı okuyabilirsiniz.',
      },
    ],
    faqs: [
      {
        q: '8. sınıf öğrencisi haftada kaç soru çözmeli?',
        a: 'Kurs ve okul dışında haftada 600–900 soru çoğu öğrenci için hedeflenebilir bir aralıktır. Sayıdan çok, yanlışların analiz edilmesi önemlidir.',
      },
      {
        q: 'Çalışma programına sosyal etkinlik eklenmeli mi?',
        a: 'Evet. Spor, müzik veya arkadaşlarla geçirilen zaman motivasyonu korur. Haftada en az yarım günün tamamen serbest bırakılmasını öneriyoruz.',
      },
    ],
  },
  {
    slug: 'sinav-kaygisi-ile-basa-cikma',
    title: 'Sınav Kaygısıyla Başa Çıkma: Öğrenci ve Veliler İçin 9 Öneri',
    metaTitle: 'Sınav Kaygısıyla Başa Çıkma: LGS ve YKS İçin 9 Öneri',
    description:
      'LGS ve YKS öncesi sınav kaygısı neden olur, nasıl azaltılır? Nefes egzersizlerinden deneme stratejisine, veli tutumundan uyku düzenine kadar rehber öğretmenlerimizden 9 pratik öneri.',
    keywords: ['sınav kaygısı', 'sınav stresi', 'LGS sınav kaygısı', 'YKS sınav kaygısı', 'Sarıyer rehberlik'],
    category: 'Rehberlik',
    datePublished: '2026-11-03',
    readMinutes: 7,
    image: IMG('photo-1503676260728-1c00da094a0b'),
    imageAlt: 'Sınav öncesi sakin bir şekilde not inceleyen öğrenci',
    relatedServices: [
      { slug: '8-sinif', label: '8. Sınıf LGS Programı' },
      { slug: '12-sinif', label: '12. Sınıf YKS Programı' },
    ],
    blocks: [
      {
        type: 'p',
        text: 'Sınavdan önce bir miktar heyecan duymak normaldir ve hatta performansı artırır. Sorun, kaygının öğrencinin bildiğini kâğıda dökmesini engelleyecek düzeye ulaşmasıdır. [Rehberlik](/rehberlik) birimimizin LGS ve YKS öğrencileriyle yaptığı çalışmalardan derlediğimiz önerileri paylaşıyoruz.',
      },
      { type: 'h2', text: 'Sınav Kaygısının Belirtileri' },
      {
        type: 'ul',
        items: [
          'Sınav sırasında bildiği konuları hatırlayamama, "zihnin boşalması"',
          'Mide bulantısı, çarpıntı, terleme, uyku problemleri',
          'Denemelerde evde çözdüğü sorulara göre belirgin düşük performans',
          'Ders çalışmaktan kaçınma ya da tam tersine bitmeyen, verimsiz çalışma',
        ],
      },
      { type: 'h2', text: 'Öğrenciler İçin 6 Öneri' },
      { type: 'h3', text: '1. Kaygıyı Tanıyın ve Adlandırın' },
      { type: 'p', text: '"Şu an heyecanlıyım ve bu normal" demek, kaygının şiddetini azaltır. Duyguyu bastırmaya çalışmak genellikle onu büyütür.' },
      { type: 'h3', text: '2. 4-7-8 Nefes Tekniği' },
      { type: 'p', text: '4 saniye burundan nefes alın, 7 saniye tutun, 8 saniyede ağızdan verin. Sınav başlamadan ve zor bir soruda takıldığınızda üç tekrar yeterlidir.' },
      { type: 'h3', text: '3. Denemeleri Gerçek Sınav Gibi Çözün' },
      {
        type: 'p',
        text: 'Kaygının büyük bölümü bilinmezlikten gelir. Sınav saatinde, gerçek sürede ve sessiz bir ortamda çözülen denemeler sınav gününü tanıdık hale getirir. [Deneme Kulübü](/services/deneme-kulubu) bu amaçla tasarlanmıştır.',
      },
      { type: 'h3', text: '4. Soru Atlama Stratejisi Belirleyin' },
      { type: 'p', text: 'Bir soruda 2 dakikadan fazla kalmayın; işaretleyip geçin. Turlama tekniği, takılmanın yarattığı panik zincirini kırar.' },
      { type: 'h3', text: '5. Uyku ve Beslenme' },
      { type: 'p', text: 'Sınavdan önceki haftalarda uyku saatini sabitleyin. Yorgun beyin kaygıya daha açıktır. Sınav sabahı ağır olmayan, tanıdık bir kahvaltı yapın.' },
      { type: 'h3', text: '6. Kendinizi Başkalarıyla Kıyaslamayın' },
      { type: 'p', text: 'Arkadaşınızın deneme neti sizin hedefinizi değiştirmez. Kendi önceki sonuçlarınızla kıyaslayın.' },
      { type: 'h2', text: 'Veliler İçin 3 Öneri' },
      {
        type: 'ol',
        items: [
          '**Sonuca değil emeğe odaklanın:** "Kaç net yaptın?" yerine "Bugün neyi daha iyi yaptın?" diye sorun.',
          '**Evde sınav konuşmalarını sınırlayın:** Akşam yemeği sınavın konuşulmadığı bir zaman olsun.',
          '**Beklentiyi gerçekçi tutun:** Hedefi öğrenciyle birlikte, deneme eğilimlerine bakarak belirleyin.',
        ],
      },
      {
        type: 'p',
        text: 'Kaygı belirtileri günlük yaşamı ciddi biçimde etkiliyorsa bir uzmandan destek almaktan çekinmeyin. Kurumumuzda öğrenciler danışman öğretmenleri ve rehberlik birimiyle düzenli görüşmeler yapar.',
      },
      { type: 'cta', title: 'Rehberlik birimimizle görüşün', text: 'Öğrencinizin motivasyonu ve sınav stratejisi için ücretsiz ön görüşme planlayalım.' },
    ],
    faqs: [
      {
        q: 'Sınav kaygısı başarıyı düşürür mü?',
        a: 'Hafif düzeyde heyecan dikkati artırır; ancak yoğun kaygı hatırlamayı zorlaştırarak performansı düşürebilir. Doğru tekniklerle kaygı yönetilebilir düzeye indirilebilir.',
      },
      {
        q: 'Sınav kaygısı için en etkili yöntem nedir?',
        a: 'Gerçek sınav koşullarında düzenli deneme çözmek ve nefes egzersizleri gibi kısa rahatlama teknikleri en etkili yöntemlerdendir. Belirtiler ağırsa bir uzmandan destek alınmalıdır.',
      },
    ],
  },
];
