import type { Metadata } from 'next';
import { SITE, trAlternates } from '@/config/site';
import PageShell from '@/components/seo/PageShell';
import Prose from '@/components/seo/Prose';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { Link } from '@/navigation';

const UPDATED = '3 Aralık 2026';

export const metadata: Metadata = {
  title: { absolute: 'KVKK Aydınlatma Metni | Tarabya Final Özel Öğretim Kursu' },
  description: `${SITE.legalName} 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında kişisel verilerin işlenmesine ilişkin aydınlatma metni.`,
  alternates: trAlternates('/kvkk-aydinlatma-metni'),
  robots: { index: true, follow: true },
};

export default function KvkkPage() {
  return (
    <PageShell>
      <Breadcrumbs items={[{ name: 'KVKK Aydınlatma Metni', path: '/kvkk-aydinlatma-metni' }]} />
      <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
        Kişisel Verilerin Korunması Kanunu Aydınlatma Metni
      </h1>
      <p className="text-sm text-slate-500 dark:text-white/40 mb-10">Son güncelleme: {UPDATED}</p>
      <Prose>
        <h2>1. Veri Sorumlusu</h2>
        <p>
          6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) uyarınca kişisel verileriniz, veri sorumlusu sıfatıyla{' '}
          <strong>{SITE.legalName}</strong> (&quot;Kurum&quot;; kamuoyunda &quot;{SITE.brand}&quot; olarak da anılır) tarafından aşağıda açıklanan
          kapsamda işlenmektedir.
        </p>
        <ul>
          <li><strong>Unvan:</strong> {SITE.legalName}</li>
          <li><strong>Adres:</strong> {SITE.address.full}</li>
          <li><strong>Telefon:</strong> {SITE.phoneDisplay}</li>
          <li><strong>E-posta:</strong> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
          <li><strong>İnternet sitesi:</strong> {SITE.origin.replace('https://', '')}</li>
        </ul>

        <h2>2. İşlenen Kişisel Veri Kategorileri</h2>
        <p>Kurumumuzla kurduğunuz ilişkinin niteliğine göre aşağıdaki veriler işlenebilir:</p>
        <ul>
          <li><strong>Kimlik:</strong> öğrenci ve veli adı soyadı, T.C. kimlik numarası (yalnızca kayıt ve resmi bildirim süreçlerinde), doğum tarihi.</li>
          <li><strong>İletişim:</strong> telefon numarası, e-posta adresi, adres, yaşanılan ilçe/semt.</li>
          <li><strong>Eğitim bilgileri:</strong> sınıf düzeyi, devam edilen okul, ilgilenilen program, deneme ve tarama sınavı sonuçları, devam durumu, ödev ve gelişim takibi.</li>
          <li><strong>Müşteri işlem:</strong> ön kayıt ve başvuru formu içerikleri, talep ve şikâyetler, görüşme notları.</li>
          <li><strong>Finans:</strong> kayıt ve ödeme bilgileri, fatura bilgileri (yalnızca kesin kayıt durumunda).</li>
          <li><strong>Görsel ve işitsel kayıtlar:</strong> açık rızanız bulunması halinde etkinlik ve başarı paylaşımlarında kullanılan fotoğraflar; güvenlik amacıyla kurum binasındaki kamera kayıtları.</li>
          <li><strong>İşlem güvenliği:</strong> internet sitesini ziyaretinizde oluşan IP adresi, tarayıcı ve cihaz bilgisi, erişim kayıtları.</li>
        </ul>
        <p>
          Öğrencilerimizin büyük bölümü 18 yaşından küçük olduğundan, öğrencilere ait kişisel veriler kural olarak veli veya yasal temsilci
          aracılığıyla ve onun bilgisi dahilinde toplanır.
        </p>

        <h2>3. Kişisel Verilerin İşlenme Amaçları</h2>
        <ul>
          <li>Ön kayıt, bilgi talebi ve ücretsiz ön görüşme taleplerinin alınması ve sizinle iletişime geçilmesi,</li>
          <li>Kesin kayıt, sözleşme ve ödeme süreçlerinin yürütülmesi,</li>
          <li>Ders programlarının planlanması, seviye belirleme, deneme sınavları ve öğrenci gelişiminin takibi,</li>
          <li>Rehberlik ve danışman öğretmenlik hizmetlerinin sunulması, velilerin bilgilendirilmesi,</li>
          <li>Millî Eğitim Bakanlığı mevzuatı ve 5580 sayılı Özel Öğretim Kurumları Kanunu başta olmak üzere ilgili mevzuattan doğan yükümlülüklerin yerine getirilmesi,</li>
          <li>Finans, muhasebe ve vergi yükümlülüklerinin yerine getirilmesi,</li>
          <li>Kurum binası ve internet sitesinin güvenliğinin sağlanması,</li>
          <li>Talep ve şikâyetlerin değerlendirilmesi, hukuki uyuşmazlıklarda hakların korunması,</li>
          <li>Açık rızanız bulunması halinde kampanya, etkinlik ve duyurularla ilgili ticari elektronik ileti gönderilmesi.</li>
        </ul>

        <h2>4. Kişisel Verilerin Toplanma Yöntemi ve Hukuki Sebebi</h2>
        <p>
          Kişisel verileriniz; internet sitemizdeki ön kayıt ve iletişim formları, telefon, e-posta, WhatsApp ve sosyal medya üzerinden
          iletişim, kurumumuzda yüz yüze yapılan görüşmeler, kayıt formları ve sözleşmeler ile güvenlik kameraları aracılığıyla, kısmen
          otomatik ve kısmen otomatik olmayan yollarla toplanmaktadır.
        </p>
        <p>Bu veriler KVKK&apos;nın 5. maddesinde belirtilen aşağıdaki hukuki sebeplere dayanılarak işlenir:</p>
        <ul>
          <li>Kanunlarda açıkça öngörülmesi (md. 5/2-a),</li>
          <li>Bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması (md. 5/2-c),</li>
          <li>Veri sorumlusunun hukuki yükümlülüğünü yerine getirebilmesi (md. 5/2-ç),</li>
          <li>Bir hakkın tesisi, kullanılması veya korunması (md. 5/2-e),</li>
          <li>İlgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla veri sorumlusunun meşru menfaati (md. 5/2-f),</li>
          <li>Yukarıdaki sebeplerin bulunmadığı hallerde (ör. fotoğrafların tanıtım amacıyla paylaşılması, ticari elektronik ileti) açık rızanız (md. 5/1).</li>
        </ul>
        <p>
          Sağlık bilgisi gibi özel nitelikli kişisel veriler, yalnızca öğrencinin eğitim sürecinde dikkate alınması gereken bir durumun
          veli tarafından bildirilmesi halinde ve KVKK&apos;nın 6. maddesindeki şartlara uygun olarak işlenir.
        </p>

        <h2>5. Kişisel Verilerin Aktarılması</h2>
        <p>Kişisel verileriniz, yukarıdaki amaçlarla sınırlı olmak üzere ve KVKK&apos;nın 8. ve 9. maddelerine uygun olarak;</p>
        <ul>
          <li>Millî Eğitim Bakanlığı ve bağlı birimleri, vergi daireleri, yargı mercileri ve kanunen yetkili diğer kamu kurum ve kuruluşlarına,</li>
          <li>Muhasebe, mali müşavirlik ve hukuk danışmanlığı hizmeti aldığımız iş ortaklarına,</li>
          <li>Ödeme işlemleri için bankalara ve ödeme kuruluşlarına,</li>
          <li>Deneme sınavı hizmeti alınan yayınevi ve sınav kuruluşlarına (yalnızca sınav sonuçlarının değerlendirilmesi için gerekli bilgiler),</li>
          <li>İnternet sitesi barındırma, e-posta ve bulut hizmeti sağlayıcılarına</li>
        </ul>
        <p>
          aktarılabilir. İnternet sitemizin barındırma ve e-posta altyapısında kullanılan bazı hizmet sağlayıcıların sunucuları yurt dışında
          bulunabilir. Bu durumda yurt dışına aktarım, KVKK&apos;nın 9. maddesinde öngörülen uygun güvencelere veya açık rızanıza dayanılarak
          gerçekleştirilir.
        </p>

        <h2>6. Saklama Süresi</h2>
        <p>
          Kişisel verileriniz, işlenme amacının gerektirdiği süre ve ilgili mevzuatta öngörülen zamanaşımı ve saklama süreleri boyunca
          muhafaza edilir. Kesin kayda dönüşmeyen ön kayıt ve bilgi talebi formları en geç 2 (iki) yıl sonunda; güvenlik kamerası kayıtları
          teknik imkânlar ölçüsünde kısa süreler içinde silinir. Süresi dolan veriler silinir, yok edilir veya anonim hale getirilir.
        </p>

        <h2>7. İlgili Kişi Olarak Haklarınız (KVKK md. 11)</h2>
        <p>Kurumumuza başvurarak;</p>
        <ul>
          <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
          <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
          <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
          <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
          <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme,</li>
          <li>KVKK&apos;nın 7. maddesindeki şartlar çerçevesinde silinmesini veya yok edilmesini isteme,</li>
          <li>Düzeltme, silme ve yok etme işlemlerinin verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
          <li>İşlenen verilerin münhasıran otomatik sistemlerle analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,</li>
          <li>Kanuna aykırı işlenmesi sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme</li>
        </ul>
        <p>haklarına sahipsiniz.</p>

        <h2>8. Başvuru Yöntemi</h2>
        <p>
          Haklarınıza ilişkin taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ&apos;e uygun olarak kimliğinizi tespit
          edici bilgilerle birlikte yazılı olarak <strong>{SITE.address.full}</strong> adresine elden veya noter aracılığıyla iletebilir; ya da
          kayıtlı elektronik posta (KEP), güvenli elektronik imza veya sistemimizde kayıtlı e-posta adresiniz üzerinden{' '}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a> adresine gönderebilirsiniz.
        </p>
        <p>
          Başvurunuz, talebin niteliğine göre en geç 30 (otuz) gün içinde ücretsiz olarak sonuçlandırılır. İşlemin ayrıca bir maliyet
          gerektirmesi halinde Kişisel Verileri Koruma Kurulu tarafından belirlenen tarife uygulanabilir.
        </p>
        <p>
          İnternet sitemizdeki çerezler ve ziyaretçi verileri hakkında ayrıntılı bilgi için{' '}
          <Link href="/gizlilik-politikasi">Gizlilik ve Çerez Politikası</Link> sayfamızı inceleyebilirsiniz.
        </p>
      </Prose>
    </PageShell>
  );
}
