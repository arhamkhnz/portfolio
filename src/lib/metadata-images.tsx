import type { ReactElement } from "react";

import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";

import { site, socialImageSize } from "@/config/metadata";

export async function getSmileIcon(withBackground = true) {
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

export async function renderSocialImage(content: ReactElement) {
  const geistRegular = await readFile(path.join(process.cwd(), "public/fonts/Geist-Regular.ttf"));

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        flexDirection: "column",
        justifyContent: "center",
        background: site.themeColor,
        color: "#000000",
        fontFamily: "Geist",
      }}
    >
      {content}
    </div>,
    {
      ...socialImageSize,
      fonts: [{ name: "Geist", data: geistRegular, weight: 400, style: "normal" }],
    },
  );
}

export async function createSocialImage() {
  const smile = await getSmileIcon(false);
  return renderSocialImage(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        padding: 76,
        fontSize: 112,
        letterSpacing: -6,
        lineHeight: 1.05,
      }}
    >
      <span>making software</span>
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <span>simpler.</span>
        <img src={smile} alt="" width={176} height={176} style={{ transform: "rotate(12deg)" }} />
      </div>
    </div>,
  );
}
