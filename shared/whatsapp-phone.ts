/** The gateway expects an international number without the leading plus. */
export function normalizeWhatsAppPhone(value: string, defaultCountryPrefix = "91"): string {
  const input = value.trim();
  if (!/^\+?[\d\s().-]+$/.test(input)) return "";
  const digits = input.replace(/\D/g, "");
  const international = input.startsWith("+") || digits.startsWith("00");
  if (international) {
    const number = input.startsWith("+") ? digits : digits.slice(2);
    return /^[1-9]\d{6,14}$/.test(number) ? number : "";
  }
  if (/^0?[1-9]\d{9}$/.test(digits)) return defaultCountryPrefix + digits.slice(-10);
  return /^[1-9]\d{10,14}$/.test(digits) ? digits : "";
}
