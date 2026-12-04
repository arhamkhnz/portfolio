import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";

import { site } from "@/config/metadata";

async function getAvatar() {
  const avatar = await readFile(path.join(process.cwd(), "public/images/avatar.png"));
  return `data:image/png;base64,${avatar.toString("base64")}`;
}

export async function createIconImage(size: number) {
  const icon = await readFile(path.join(process.cwd(), "public/images/smile.svg"));
  const src = `data:image/svg+xml;base64,${icon.toString("base64")}`;

  return new ImageResponse(<img src={src} alt="" width={size} height={size} />, {
    width: size,
    height: size,
  });
}

export async function createSocialImage() {
  const avatar = await getAvatar();

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 72,
        background: site.themeColor,
        color: "#000000",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        <img src={avatar} alt="" width={96} height={96} style={{ objectFit: "cover", borderRadius: 16 }} />
        <span style={{ fontSize: 56, fontWeight: 700 }}>{site.name}</span>
      </div>
      <div style={{ display: "flex", maxWidth: 1000, fontSize: 36, lineHeight: 1.4 }}>{site.description}</div>
      <span style={{ fontSize: 26, color: "#737373" }}>{new URL(site.url).hostname}</span>
    </div>,
    { width: 1200, height: 630 },
  );
}
