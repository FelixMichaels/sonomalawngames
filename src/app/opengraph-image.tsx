import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = "Sonoma Lawn Games — handcrafted wooden lawn game rentals";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [typeface, hills] = await Promise.all([
    readFile(join(process.cwd(), "src/app/fonts/young-serif.ttf")),
    readFile(join(process.cwd(), "public/images/sonoma.jpg")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          ...size,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          backgroundColor: "#fff",
          color: "#173f30",
          fontFamily: "Young Serif",
        }}
      >
        <img
          src={`data:image/jpeg;base64,${hills.toString("base64")}`}
          alt=""
          width={1200}
          height={400}
          style={{ position: "absolute", bottom: 0 }}
        />
        <div style={{ fontSize: 94, letterSpacing: -2, marginTop: 46 }}>
          {site.name}
        </div>
        <div style={{ fontSize: 34, marginTop: 4 }}>Weekend rentals in Sonoma County</div>
      </div>
    ),
    { ...size, fonts: [{ name: "Young Serif", data: typeface, weight: 400, style: "normal" }] },
  );
}
