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
          backgroundColor: "#09090b",
          padding: 80,
          color: "#fafafa",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              backgroundColor: "#27272a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              fontWeight: 800,
              color: "#fafafa",
              border: "1px solid #3f3f46",
            }}
          >
            A
          </div>
          <span style={{ fontSize: 24, fontWeight: 600, color: "#a1a1aa" }}>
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
          <div style={{ fontSize: 26, color: "#a1a1aa", maxWidth: 900 }}>
            {personalInfo.shortBio}
          </div>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"].map(
            (tech) => (
              <div
                key={tech}
                style={{
                  fontSize: 18,
                  padding: "8px 18px",
                  borderRadius: 9999,
                  backgroundColor: "#18181b",
                  border: "1px solid #27272a",
                  color: "#d4d4d8",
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
