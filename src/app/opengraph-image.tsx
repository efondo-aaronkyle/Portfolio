import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const alt = "Aaron Kyle Efondo - Software Engineer Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  const { personalInfo } = portfolioData;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0C0C0F",
          padding: 80,
          color: "#F4F4F5",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              backgroundColor: "#18181B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              fontWeight: 800,
              color: "#F4F4F5",
              border: "1px solid #2A2A30",
            }}
          >
            A
          </div>
          <span style={{ fontSize: 24, fontWeight: 600, color: "#A0A0A8" }}>
            {personalInfo.name}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              display: "flex",
              fontSize: 60,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            Full-Stack Software Engineer
          </div>
          <div style={{ fontSize: 26, color: "#A0A0A8", maxWidth: 900 }}>
            {personalInfo.shortBio}
          </div>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {["React JS", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Python"].map(
            (tech) => (
              <div
                key={tech}
                style={{
                  fontSize: 18,
                  padding: "8px 18px",
                  borderRadius: 9999,
                  backgroundColor: "#1E1E22",
                  border: "1px solid #2A2A30",
                  color: "#E4E4E8",
                }}
              >
                {tech}
              </div>
            )
          )}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
