export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(isoDate: string): string {
  if (!isoDate) return "—";
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatDateTime(isoDate: string): string {
  if (!isoDate) return "—";
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function buildWhatsAppLink(
  whatsappNumber: string,
  hospitalName: string,
  serviceOrDoctor?: string
): string {
  const digits = whatsappNumber.replace(/\D/g, "");
  const message = serviceOrDoctor
    ? `Hello, I would like to enquire about an appointment at ${hospitalName}. Preferred date: ____. Service/Doctor: ${serviceOrDoctor}. Please confirm availability.`
    : `Hello, I would like to enquire about an appointment at ${hospitalName}. Preferred date: ____. Service/Doctor: ____. Please confirm availability.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function pickLang<
  T extends { [key: string]: unknown }
>(obj: T, prefix: string, lang: "en" | "mr" | "hi"): string {
  const val = obj[`${prefix}_${lang}`] ?? obj[`${prefix}_en`];
  return typeof val === "string" ? val : "";
}
