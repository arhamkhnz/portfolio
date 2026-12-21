import { socialImageSize } from "@/config/metadata";
import { getSmileIcon, renderSocialImage } from "@/lib/metadata-images";

export async function createComponentImage(title: string, description: string) {
  const smile = await getSmileIcon(false);

  return renderSocialImage(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: "0 0 24px 99px",
      }}
    >
      <svg
        {...socialImageSize}
        viewBox="0 0 1200 630"
        style={{ position: "absolute", top: 0, left: 0 }}
        fill="none"
        stroke="#4355ee"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path transform="translate(72 68) rotate(9)" d="M0-27Q2-6 24-2Q5 2 1 26Q-4 6-24 3Q-3-4 0-27Z" strokeWidth="5" />
        <path d="M944 269q-18-23-40-35M1001 227q-11-33-26-56M1067 215q1-23 6-43" strokeWidth="12" />
      </svg>
      <img
        src={smile}
        alt=""
        width={620}
        height={620}
        style={{ position: "absolute", right: -184, bottom: -173, transform: "rotate(-17deg)" }}
      />
      <span style={{ marginLeft: -8, fontSize: 110, lineHeight: 1.1, letterSpacing: -4.7, color: "#171717" }}>
        {title}
      </span>
      <span
        style={{
          width: 680,
          marginTop: 31,
          fontSize: 40,
          lineHeight: 1.35,
          letterSpacing: -1,
          color: "#525252",
          textWrap: "balance",
        }}
      >
        {description}
      </span>
    </div>,
  );
}
