import { BUSINESS_CONFIG } from '../config/business';

export function getSanitizedWhatsAppNumber() {
  const digits = (BUSINESS_CONFIG.whatsappNumber || '').replace(/\D/g, '');
  return digits.length >= 8 ? digits : '';
}

export function isWhatsAppConfigured() {
  return Boolean(getSanitizedWhatsAppNumber());
}

export function buildWhatsAppUrl(message = BUSINESS_CONFIG.defaultWhatsAppMessage) {
  const number = getSanitizedWhatsAppNumber();
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function formatOrderEnquiryMessage(data) {
  const lines = [
    `*${BUSINESS_CONFIG.brandName} — Custom Order Enquiry*`,
    '',
    `*Name:* ${data.customerName || '-'}`,
    `*Phone:* ${data.phoneNumber || '-'}`,
    `*Service Required:* ${data.serviceRequired || '-'}`,
    `*Flower / Garland Type:* ${data.garlandType || '-'}`,
    `*Event Date:* ${data.eventDate || '-'}`,
    `*Quantity:* ${data.quantity || '-'}`,
  ];

  if (data.customRequirements?.trim()) {
    lines.push(`*Custom Notes:* ${data.customRequirements.trim()}`);
  }

  lines.push('', 'Sent from the UM Flowers Services website.');
  return lines.join('\n');
}
