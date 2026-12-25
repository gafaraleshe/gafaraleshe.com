// The preview card shown when any page of the site is shared.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Gafar Aleshe, software engineer and filmmaker";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const photo = await readFile(
    join(process.cwd(), "public/assets/gafar-profile.jpg"),
    "base64"
  );
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 90,
          background: "#060606",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, letterSpacing: -3 }}>
            hello, Gafar here
          </div>
          <div style={{ marginTop: 20, fontSize: 32, color: "#a1a1a1" }}>
            Software engineer and filmmaker
          </div>
          <div style={{ marginTop: 60, fontSize: 26, color: "#8a8a8a" }}>
            gafaraleshe.com
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/jpeg;base64,${photo}`}
          alt=""
          width={300}
          height={300}
          style={{ borderRadius: 28, objectFit: "cover" }}
        />
      </div>
    ),
    size
  );
}
