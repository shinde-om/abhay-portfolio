import { ImageResponse } from "next/og";
import { MARK_A, MARK_TICK } from "@/components/LogoMark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS home-screen icon. iOS applies its own rounded mask, so the square is full-bleed here.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="180" height="180">
<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#202228"/><stop offset="1" stop-color="#0b0c0e"/></linearGradient></defs>
<rect width="64" height="64" fill="url(#bg)"/>
<g transform="translate(4.5 3) scale(0.86)">
<path d="${MARK_A}" fill="#f3f3f1" fill-rule="evenodd"/>
<path d="${MARK_TICK}" fill="#22c993"/>
</g>
</svg>`;

export default function AppleIcon() {
  return new ImageResponse(
    (
      // eslint-disable-next-line @next/next/no-img-element
      <img width={180} height={180} alt="" src={`data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`} />
    ),
    size,
  );
}
