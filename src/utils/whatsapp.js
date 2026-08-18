/**
 * WhatsApp Helper for Bima Piano
 * Official Number: +62 857 2131 1164
 */

export const BIMA_WHATSAPP_NUMBER = '6285721311164';
export const BIMA_PHONE_DISPLAY = '+62 22 4238962';
export const BIMA_PHONE_TEL = '+62224238962';
export const BIMA_ADDRESS = 'Jl. Ranggagempol No. 5, Dago / Citarum, Bandung 40115';
export const BIMA_INSTAGRAM = 'bimapiano';

/**
 * Generate a pre-filled WhatsApp click-to-chat URL
 */
export function createWhatsAppBookingUrl({
  studentName = '',
  parentName = '',
  phoneWA = '',
  instrument = '',
  level = '',
  preferredDay = '',
  preferredTime = '',
  teacherName = '',
  notes = '',
}) {
  let message = `Halo Bima Piano (Bandung Music Academy) 👋\n\nSaya ingin konsultasi / menjadwalkan *Trial Class* dengan rincian berikut:\n`;

  if (studentName) message += `• *Nama Calon Murid*: ${studentName}\n`;
  if (parentName) message += `• *Nama Orang Tua*: ${parentName}\n`;
  if (phoneWA) message += `• *No. WhatsApp*: ${phoneWA}\n`;
  if (instrument) message += `• *Instrumen*: ${instrument}\n`;
  if (level) message += `• *Jenjang / Usia*: ${level}\n`;
  if (teacherName) message += `• *Pilihan Pengajar*: ${teacherName}\n`;
  if (preferredDay || preferredTime) {
    message += `• *Jadwal yang Diinginkan*: ${preferredDay || ''} ${preferredTime ? `(${preferredTime})` : ''}\n`;
  }
  if (notes) message += `• *Catatan / Pengalaman Musik*: ${notes}\n`;

  message += `\nMohon informasi ketersediaan jadwal dan prosedur trial di studio Ranggagempol Dago. Terima kasih!`;

  return `https://wa.me/${BIMA_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Simple general WhatsApp enquiry URL
 */
export function createGeneralWhatsAppUrl(customTopic = '') {
  let message = `Halo Bima Piano, saya ingin bertanya seputar program kursus musik dan jadwal di Jl. Ranggagempol Dago Bandung.`;
  if (customTopic) {
    message = `Halo Bima Piano, saya tertarik dengan informasi mengenai *${customTopic}*. Bisa dibantu informasi lebih lanjut?`;
  }
  return `https://wa.me/${BIMA_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
