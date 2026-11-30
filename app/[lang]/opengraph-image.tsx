import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = site.name;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#0A0A0B",
          color: "#EDEDF0",
        }}
      >
        <div style={{ fontSize: 32, color: "#E879F9" }}>~/akbar</div>
        <div style={{ fontSize: 80, fontWeight: 700, marginTop: 16 }}>{site.name}</div>
        <div style={{ fontSize: 36, color: "#8D8D99", marginTop: 16 }}>
          Frontend-focused Software Engineer
        </div>
      </div>
    ),
    size,
  );
}
