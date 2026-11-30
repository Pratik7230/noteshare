import { siteUrl } from "@/lib/site";

// Only pages worth finding in search. Add new public pages (features, templates, about, privacy) here.
export default function sitemap() {
  return [{ url: `${siteUrl()}/`, changeFrequency: "monthly", priority: 1 }];
}
