import { ImageResponse } from "next/og";

// Icono para pantalla de inicio en iOS, misma marca que el favicon.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1F4A6B",
          color: "#FAF6EF",
          fontSize: 110,
          fontWeight: 600,
        }}
      >
        S
      </div>
    ),
    { ...size },
  );
}
