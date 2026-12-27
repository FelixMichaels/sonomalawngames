import { ImageResponse } from "next/og";

export const alt = "Sonoma Lawn Games — handcrafted wooden lawn game rentals";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "#FAF7F2",
          color: "#233329",
          padding: "72px",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, color: "#B87333" }}>
          SANTA ROSA · SONOMA COUNTY
        </div>
        <div style={{ fontSize: 84, marginTop: 18, lineHeight: 1.05 }}>
          Sonoma Lawn Games
        </div>
        <div style={{ fontSize: 32, marginTop: 24, color: "#5C675F" }}>
          Handcrafted wooden lawn games for wine-country weekends
        </div>
      </div>
    ),
    size,
  );
}
