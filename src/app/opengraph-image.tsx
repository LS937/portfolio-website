import { ImageResponse } from "next/og";

export const alt = "Lavish Singla — backend systems, deployment pipelines and AI agents";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const block = (style: React.CSSProperties) => <div style={{ position: "absolute", borderRadius: 6, ...style }} />;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#e6e6e1", position: "relative", padding: 80 }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", color: "#1c1e21" }}>
          <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: -5, lineHeight: 0.95 }}>Lavish</div>
          <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: -5, lineHeight: 0.95 }}>Singla</div>
          <div style={{ fontSize: 32, marginTop: 36, color: "#6a6b68", maxWidth: 620 }}>
            Backend systems, deployment pipelines and AI agents.
          </div>
        </div>
        {block({ left: 800, top: 80, width: 130, height: 280, background: "#1c1e21" })}
        {block({ left: 940, top: 80, width: 180, height: 130, background: "#f1f1ed" })}
        {block({ left: 940, top: 220, width: 100, height: 140, background: "#2445a6" })}
        {block({ left: 1050, top: 220, width: 70, height: 90, background: "#e2a62e" })}
        {block({ left: 1050, top: 320, width: 70, height: 40, background: "#c4392a" })}
        {block({ left: 800, top: 370, width: 320, height: 180, background: "#cfcfc8" })}
      </div>
    ),
    size,
  );
}
