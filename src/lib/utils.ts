export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function toTelHref(phone: string) {
  const digits = phone.replace(/\D/g, "").slice(-10);
  return `tel:+91${digits}`;
}

export function toWhatsAppHref(phone: string, message?: string) {
  const digits = phone.replace(/\D/g, "").slice(-10);
  const base = `https://wa.me/91${digits}`;

  if (!message) {
    return base;
  }

  return `${base}?text=${encodeURIComponent(message)}`;
}
