import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "./theme";

// Slowly drifting warm glow + vignette shared by every scene.
export const Ambient: React.FC<{ hue?: number; strength?: number }> = ({
  hue = 0,
  strength = 1,
}) => {
  const frame = useCurrentFrame();
  const x = 50 + Math.sin(frame / 70) * 12;
  const y = 38 + Math.cos(frame / 90) * 8;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.night,
        filter: `hue-rotate(${hue}deg)`,
      }}
    >
      <AbsoluteFill
        style={{
          opacity: strength,
          background: `radial-gradient(circle at ${x}% ${y}%, rgba(255,179,92,0.28) 0%, rgba(255,179,92,0.06) 35%, transparent 65%)`,
        }}
      />
      <AbsoluteFill
        style={{
          opacity: interpolate(Math.sin(frame / 40), [-1, 1], [0.4, 0.8]),
          background: `radial-gradient(circle at ${100 - x}% ${100 - y / 2}%, rgba(90,140,255,0.12) 0%, transparent 55%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.75) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
