import { SITE } from '@/config/site';

type LeadUserData = {
  phone_sha256_e164?: string;
  phone_sha256_digits?: string;
  email_sha256?: string;
  email_sha256_google?: string;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

async function sha256(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

/** Ülke kodlu, yalnızca rakam: "0532 123 45 67" → "905321234567". Geçersizse null. */
function normalizePhone(raw: string): string | null {
  const hasPlus = raw.trim().startsWith('+');
  let digits = raw.replace(/\D/g, '');
  if (!hasPlus) {
    if (digits.startsWith('00')) digits = digits.slice(2);
    else if (digits.length === 11 && digits.startsWith('0')) digits = `90${digits.slice(1)}`;
    else if (digits.length === 10 && !digits.startsWith('0')) digits = `90${digits}`;
  }
  // "+90 0532 ..." yazımındaki fazladan sıfır
  if (digits.startsWith('900')) digits = `90${digits.slice(3)}`;
  if (digits.startsWith('90')) return digits.length === 12 ? digits : null;
  return /^[1-9]\d{7,14}$/.test(digits) ? digits : null;
}

async function buildUserData(contact: { phone?: string; email?: string }): Promise<LeadUserData> {
  const data: LeadUserData = {};

  const phone = normalizePhone(contact.phone ?? '');
  if (phone) {
    data.phone_sha256_e164 = await sha256(`+${phone}`);
    data.phone_sha256_digits = await sha256(phone);
  }

  const email = (contact.email ?? '').replace(/\s/g, '').toLowerCase();
  if (email) {
    const [local, domain] = email.split('@');
    const isGmail = domain === 'gmail.com' || domain === 'googlemail.com';
    data.email_sha256 = await sha256(email);
    data.email_sha256_google = isGmail
      ? await sha256(`${local.replace(/\./g, '')}@${domain}`)
      : data.email_sha256;
  }

  return data;
}

/**
 * GTM'e generate_lead olayını basar. Yalnızca form BAŞARIYLA gönderildikten sonra,
 * varsa yönlendirmeden önce çağrılmalı. Ham kişisel veri dataLayer'a yazılmaz.
 * Ölçüm hatası formun akışını bozmasın diye hata fırlatmaz.
 */
export async function trackLead(contact: { phone?: string; email?: string }): Promise<void> {
  try {
    const leadUserData = await buildUserData(contact);
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ lead_user_data: null });
    window.dataLayer.push({
      event: 'generate_lead',
      kurum: SITE.brand,
      lead_user_data: leadUserData,
    });
  } catch (err) {
    console.error('[trackLead]', err);
  }
}
