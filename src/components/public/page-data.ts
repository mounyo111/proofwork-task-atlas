import field from "@/assets/proofwork-field.webp.asset.json";
import review from "@/assets/proofwork-review.webp.asset.json";
import fieldShare from "@/assets/proofwork-field-share.jpg.asset.json";
import reviewShare from "@/assets/proofwork-review-share.jpg.asset.json";

export type PublicPage = "product" | "how" | "businesses" | "pioneers";
// The verified preview origin serves these immutable CDN assets before publication.
const assetOrigin = "https://id-preview--c61a8b73-b780-4aed-b231-1ae4539a5d48.lovable.app";
export const publicPages = {
  product: { path: "/product", image: assetOrigin + review.url, share: assetOrigin + reviewShare.url },
  how: { path: "/how-it-works", image: assetOrigin + review.url, share: assetOrigin + reviewShare.url },
  businesses: { path: "/businesses", image: assetOrigin + field.url, share: assetOrigin + fieldShare.url },
  pioneers: { path: "/pioneers", image: assetOrigin + field.url, share: assetOrigin + fieldShare.url },
} as const;
export const productSystems = ["agent", "network", "verify", "trust"] as const;
export const innovations = ["contract", "engine", "graph", "passport", "api"] as const;
export const stages = ["request", "structure", "match", "execute", "verify", "deliver"] as const;
export const businessCases = ["supplier", "inspection", "delivery", "retail", "research", "field"] as const;
