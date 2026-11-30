import { ImageResponse } from "next/og";

// Preview image shown when a NoteShare link is shared (Google, X, Slack, WhatsApp, ...).
export const alt = "NoteShare: the free online notepad for writing and sharing notes";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// public/noteshare.svg with the light-theme colours written inline (the image renderer ignores CSS classes).
const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="76 60 380 380" width="500" height="500" fill="none">
<path d="M120 70 h180 l100 100 v240 a20 20 0 0 1 -20 20 h-260 a20 20 0 0 1 -20 -20 v-320 a20 20 0 0 1 20 -20 z" fill="#00D2FF"/>
<path d="M300 70 v80 a20 20 0 0 0 20 20 h80 z" fill="#007BFF"/>
<rect x="160" y="170" width="120" height="16" rx="8" fill="#ffffff"/>
<rect x="160" y="220" width="160" height="16" rx="8" fill="#ffffff"/>
<rect x="160" y="270" width="100" height="16" rx="8" fill="#ffffff"/>
<line x1="330" y1="280" x2="410" y2="220" stroke="#1E1E2F" stroke-width="16" stroke-linecap="round"/>
<line x1="330" y1="280" x2="410" y2="340" stroke="#1E1E2F" stroke-width="16" stroke-linecap="round"/>
<circle cx="330" cy="280" r="30" fill="#1E1E2F"/>
<circle cx="410" cy="220" r="22" fill="#1E1E2F"/>
<circle cx="410" cy="340" r="22" fill="#1E1E2F"/>
<circle cx="330" cy="280" r="12" fill="#00D2FF"/>
<circle cx="410" cy="220" r="8" fill="#ffffff"/>
<circle cx="410" cy="340" r="8" fill="#ffffff"/>
</svg>`;
const LOGO_SRC = `data:image/svg+xml;base64,${Buffer.from(LOGO_SVG).toString("base64")}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#f6f7fb",
          color: "#1e1e2f",
          borderBottom: "16px solid #2f5bea",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <img src={LOGO_SRC} width={88} height={88} alt="" />
          <div style={{ marginLeft: 24, fontSize: 52 }}>NoteShare</div>
        </div>
        <div style={{ marginTop: 56, fontSize: 104, letterSpacing: -3, lineHeight: 1 }}>Write. Save. Share.</div>
        <div style={{ marginTop: 28, fontSize: 33, color: "#5b5f73" }}>
          The free online notepad for sharing notes. No account needed.
        </div>
      </div>
    ),
    size
  );
}
