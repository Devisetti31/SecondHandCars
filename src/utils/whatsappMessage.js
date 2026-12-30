import { contactInfo } from '../data/contactInfo';

export function buildWhatsAppUrl({ carTitle, message } = {}) {
  const defaultMessage = carTitle
    ? `Hello DriveNest, I am interested in purchasing the ${carTitle}. Please share more details about this vehicle.`
    : `Hello DriveNest, I would like to enquire about your pre-owned car inventory. Please share more details.`;

  const finalMessage = message ? message.trim() : defaultMessage;
  return `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(finalMessage)}`;
}

export function buildMailtoUrl({ subject, body, email } = {}) {
  const recipient = email || contactInfo.email;
  const finalSubject = subject || 'Enquiry about Pre-Owned Vehicle on DriveNest';
  const finalBody = body || '';
  return `mailto:${recipient}?subject=${encodeURIComponent(finalSubject)}&body=${encodeURIComponent(finalBody)}`;
}

export function buildTelUrl(phone) {
  return `tel:${phone || contactInfo.phone}`;
}
