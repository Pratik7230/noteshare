// Public site details shared by page metadata, robots.txt, the sitemap and the share image.
export const SITE_NAME = "NoteShare";
export const SITE_TITLE = "NoteShare – Free Online Notepad to Write & Share Notes";
export const SITE_DESCRIPTION =
  "A fast online notepad. Write instantly, share with a link, protect with a password. No account needed.";

// Absolute site origin with no trailing slash. Set APP_URL to the real domain in production.
export function siteUrl() {
  return (process.env.APP_URL || "http://localhost:3000").replace(/\/+$/, "");
}
