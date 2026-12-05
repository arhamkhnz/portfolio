import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";

import { site } from "@/config/metadata";

async function getSmileIcon(withBackground = true) {
  const icon = await readFile(path.join(process.cwd(), "public/images/smile-icon.svg"), "utf8");
  const svg = withBackground
    ? icon
    : icon.replace(/<rect\b[^>]*\/>/, "").replace('stroke="#fff9e9"', 'stroke="#4355ee"');
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

export async function createIconImage(size: number) {
  const src = await getSmileIcon();

  return new ImageResponse(<img src={src} alt="" width={size} height={size} />, {
    width: size,
    height: size,
  });
}

export async function createSocialImage() {
  const [smile, geistRegular] = await Promise.all([
    getSmileIcon(false),
    readFile(path.join(process.cwd(), "public/fonts/Geist-Regular.ttf")),
  ]);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        flexDirection: "column",
        justifyContent: "center",
        padding: 76,
        background: site.themeColor,
        color: "#000000",
        fontFamily: "Geist",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 112,
          fontWeight: 400,
          letterSpacing: -6,
          lineHeight: 1.05,
        }}
      >
        <span>making software</span>
        <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
          <span>simpler.</span>
          <img src={smile} alt="" width={176} height={176} style={{ transform: "rotate(12deg)" }} />
        </div>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [{ name: "Geist", data: geistRegular, weight: 400, style: "normal" }],
    },
  );
}
