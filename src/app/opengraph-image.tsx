import { ImageResponse } from "next/og";

export const alt = "João Vitor Buske — Desenvolvimento, Cloud e Dados";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background:
            "radial-gradient(circle at 80% 20%, #173568 0%, #080d18 38%, #05070d 75%)",
          color: "#f8fafc",
          display: "flex",
          fontFamily: "sans-serif",
          height: "100%",
          justifyContent: "center",
          padding: "72px",
          width: "100%",
        }}
      >
        <div
          style={{
            border: "1px solid rgba(96, 165, 250, 0.25)",
            borderRadius: "32px",
            display: "flex",
            flexDirection: "column",
            padding: "56px 64px",
            width: "100%",
          }}
        >
          <div style={{ color: "#60a5fa", display: "flex", fontSize: 24, letterSpacing: 5 }}>
            PORTFÓLIO
          </div>
          <div style={{ display: "flex", fontSize: 78, fontWeight: 700, marginTop: 24 }}>
            João Vitor Buske
          </div>
          <div style={{ color: "#94a3b8", display: "flex", fontSize: 34, marginTop: 18 }}>
            Desenvolvimento em formação · C# · Python · Cloud · Dados
          </div>
        </div>
      </div>
    ),
    size,
  );
}
