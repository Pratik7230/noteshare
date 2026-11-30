import { siteUrl } from "@/lib/site";

// /n/ is deliberately not blocked: note pages send "noindex", and Google only sees that if it may crawl them.
// Blocking them here would let a linked note still show up in search as a bare URL.
export default function robots() {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/dashboard"] }], sitemap: `${siteUrl()}/sitemap.xml` };
}
