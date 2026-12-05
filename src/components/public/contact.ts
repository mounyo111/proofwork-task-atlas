export const EARLY_ACCESS_EMAIL = "proofwork300@gmail.com";
export function earlyAccessHref(subject: string, body: string) {
  return `mailto:${EARLY_ACCESS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
