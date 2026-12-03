import type { Metadata } from 'next';
import { SITE, trAlternates } from '@/config/site';
import PageShell from '@/components/seo/PageShell';
import Prose from '@/components/seo/Prose';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { Link } from '@/navigation';

const UPDATED = '3 Aralık 2026';

export const metadata: Metadata = {
  title: { absolute: 'Gizlilik ve Çerez Politikası | Tarabya Final Özel Öğretim Kursu' },
  description: `${SITE.legalName} internet sitesi gizlilik ve çerez politikası: hangi verilerin toplandığı, nasıl korunduğu ve haklarınız.`,
  alternates: trAlternates('/gizlilik-politikasi'),
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <PageShell>
      <Breadcrumbs items={[{ name: 'Gizlilik ve Çerez Politikası', path: '/gizlilik-politikasi' }]} />
      <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
        Gizlilik ve Çerez Politikası
      </h1>
      <p className="text-sm text-slate-500 dark:text-white/40 mb-10">Son güncelleme: {UPDATED}</p>
      <Prose>
        <p>
          Bu politika, <strong>{SITE.legalName}</strong> (&quot;Kurum&quot;, &quot;{SITE.brand}&quot;) tarafından işletilen{' '}
          <strong>{SITE.origin.replace('https://', '')}</strong> internet sitesini ziyaret ettiğinizde ve sitedeki formları kullandığınızda
          kişisel verilerinizin nasıl toplandığını, kullanıldığını ve korunduğunu açıklar. Kişisel verilerin işlenmesine ilişkin ayrıntılı
          bilgilendirme için <Link href="/kvkk-aydinlatma-metni">KVKK Aydınlatma Metni</Link>&apos;ni inceleyebilirsiniz.
        </p>

        <h2>1. Topladığımız Bilgiler</h2>
        <h3>Sizin bize ilettiğiniz bilgiler</h3>
        <p>
          Ön kayıt, ücretsiz ön görüşme veya iletişim formlarını doldurduğunuzda öğrenci ve veli adı, telefon numarası, e-posta adresi, sınıf
          düzeyi, okul, yaşanılan semt, ilgilenilen program ve mesajınızda paylaştığınız bilgiler tarafımıza ulaşır.
        </p>
        <h3>Otomatik olarak oluşan bilgiler</h3>
        <p>
          Siteyi ziyaret ettiğinizde, sitenin çalışması ve güvenliği için sunucu kayıtlarında IP adresi, ziyaret tarihi ve saati, tarayıcı ve
          cihaz türü, görüntülenen sayfalar gibi teknik bilgiler oluşabilir.
        </p>

        <h2>2. Bilgileri Nasıl Kullanıyoruz?</h2>
        <ul>
          <li>Bilgi ve ön kayıt taleplerinize dönüş yapmak, görüşme planlamak,</li>
          <li>Öğrenciye uygun programı önermek,</li>
          <li>Sitenin güvenli ve doğru çalışmasını sağlamak, kötüye kullanımı önlemek,</li>
          <li>Yasal yükümlülüklerimizi yerine getirmek.</li>
        </ul>
        <p>Form bilgileriniz <strong>satılmaz, kiralanmaz</strong> ve reklam amacıyla üçüncü kişilerle paylaşılmaz.</p>

        <h2>3. Çerezler</h2>
        <p>
          Çerezler, ziyaret ettiğiniz sitenin tarayıcınıza kaydettiği küçük metin dosyalarıdır. Sitemizde yalnızca sitenin çalışması için
          gerekli olan <strong>zorunlu çerezler</strong> ve tercihlerinizi hatırlayan <strong>işlevsel</strong> kayıtlar kullanılmaktadır:
        </p>
        <table>
          <thead>
            <tr><th>Tür</th><th>Amaç</th><th>Süre</th></tr>
          </thead>
          <tbody>
            <tr><td>Zorunlu (dil/yönlendirme)</td><td>Sayfaların doğru dilde ve doğru adreste açılması</td><td>Oturum / en fazla 1 yıl</td></tr>
            <tr><td>İşlevsel (tema tercihi)</td><td>Açık/koyu tema seçiminizin tarayıcınızda hatırlanması (yerel depolama)</td><td>Siz silene kadar</td></tr>
          </tbody>
        </table>
        <p>
          Sitemize ileride ziyaretçi istatistiği (analitik) veya reklam ölçümü çerezleri eklenmesi halinde, bu çerezler yalnızca açık
          onayınız alınarak çalıştırılacak ve bu politika güncellenecektir. Çerezleri tarayıcınızın ayarlarından dilediğiniz zaman silebilir
          veya engelleyebilirsiniz; ancak zorunlu çerezlerin engellenmesi sitenin bazı bölümlerinin çalışmamasına yol açabilir.
        </p>

        <h2>4. Üçüncü Taraf Hizmetler</h2>
        <p>
          Sitemiz, kurum konumunu göstermek için harita hizmeti ve sosyal medya bağlantıları içerebilir. Bu hizmetlere ait içerikleri
          görüntülediğinizde veya bağlantılara tıkladığınızda ilgili hizmet sağlayıcının kendi gizlilik politikası geçerli olur. Site
          barındırma ve e-posta altyapısı için kullanılan hizmet sağlayıcıların sunucuları yurt dışında bulunabilir.
        </p>

        <h2>5. Veri Güvenliği</h2>
        <p>
          Siteye tüm bağlantılar SSL/TLS ile şifrelenir. Form bilgilerine yalnızca yetkili kurum personeli erişebilir. Kişisel verilerin
          korunması için KVKK&apos;nın 12. maddesi kapsamında gerekli idari ve teknik tedbirler alınmaktadır.
        </p>

        <h2>6. Çocukların Gizliliği</h2>
        <p>
          Hizmetlerimiz ortaokul ve lise öğrencilerine yöneliktir. 18 yaşından küçük öğrencilere ait formların veli veya yasal temsilci
          tarafından ya da onun bilgisi dahilinde doldurulmasını rica ederiz.
        </p>

        <h2>7. Haklarınız ve İletişim</h2>
        <p>
          KVKK&apos;nın 11. maddesindeki haklarınızı kullanmak veya bu politika hakkında soru sormak için{' '}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a> adresine yazabilir, {SITE.phoneDisplay} numaralı telefondan bize ulaşabilir ya da{' '}
          {SITE.address.full} adresine yazılı başvuru yapabilirsiniz.
        </p>

        <h2>8. Değişiklikler</h2>
        <p>
          Bu politika gerektiğinde güncellenebilir. Güncel sürüm her zaman bu sayfada yayımlanır; sayfanın üst kısmındaki &quot;Son
          güncelleme&quot; tarihi en son değişikliği gösterir.
        </p>
      </Prose>
    </PageShell>
  );
}
