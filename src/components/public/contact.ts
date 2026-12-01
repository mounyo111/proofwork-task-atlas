export const EARLY_ACCESS_EMAIL = "mnyongesa58@gmail.com";
export function earlyAccessHref(subject: string) {
  return `mailto:${EARLY_ACCESS_EMAIL}?subject=${encodeURIComponent(subject)}`;
}
