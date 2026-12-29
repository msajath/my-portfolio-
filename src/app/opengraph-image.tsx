import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { recoveries } from "@/components/figures/recovery-bands";
import { site } from "@/content/site";

export const alt = `${site.name}: ${site.headline.join(" ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const blue = "#1d53c6";
const orange = "#ff8b1a";
const font = await readFile(join(process.cwd(), "src/fonts/schibsted-grotesk-600.ttf"));

/** The picture that chats and social networks show next to a link to this site. */
export default function PreviewImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          paddingTop: 56,
          background: "#ffffff",
          color: "#0b1f4b",
          fontFamily: "Schibsted Grotesk",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", paddingLeft: 64 }}>
          <div style={{ fontSize: 32 }}>{site.name}</div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 36, fontSize: 88, lineHeight: 1 }}>
            {site.headline.map((line) => (
              <div key={line} style={{ letterSpacing: -3 }}>
                {line}
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {recoveries.map(({ failure, seconds }) => (
            <div key={failure} style={{ display: "flex", height: 34, marginTop: 4, background: blue }}>
              <div style={{ marginLeft: "34%", width: `${seconds * 0.36}%`, background: orange }} />
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Schibsted Grotesk", data: font, weight: 600, style: "normal" }] },
  );
}
