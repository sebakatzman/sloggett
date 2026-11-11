import { ImageResponse } from "next/og";

// Favicon generado con la "S" de Sloggett sobre el azul de marca (#1F4A6B).
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
          fontSize: 22,
          fontWeight: 600,
        }}
      >
        S
      </div>
    ),
    { ...size },
  );
}
