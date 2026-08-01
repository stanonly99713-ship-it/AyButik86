export function resolveWhatsAppNumber(
  settings:
    | { whatsapp?: string | null; phone?: string | null }
    | null
    | undefined
): string | null | undefined {
  return settings?.whatsapp || settings?.phone;
}

export function buildWhatsAppLink(
  phone: string | null | undefined,
  message?: string
): string | null {
  if (!phone) return null;

  const digits = phone.replace(/\D/g, "");
  if (!digits) return null;

  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
