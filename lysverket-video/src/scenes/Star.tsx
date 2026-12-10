import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { Ambient } from "../Ambient";
import { Reveal } from "../Reveal";
import { COLORS, sans, serif } from "../theme";

export const Star: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Ambient strength={1.3} />
      {/* rays */}
      <AbsoluteFill
        style={{
          background:
            "repeating-conic-gradient(from 0deg at 50% 45%, rgba(255,215,154,0.08) 0deg 4deg, transparent 4deg 18deg)",
          rotate: `${frame * 0.25}deg`,
          scale: 2,
          opacity: interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" }),
        }}
      />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 100px" }}>
        <Interactive.Div
          name="Big one"
          style={{
            fontFamily: serif,
            fontWeight: 600,
            fontSize: 520,
            lineHeight: 0.9,
            color: COLORS.light,
            textShadow: "0 0 60px rgba(255,179,92,0.9), 0 0 160px rgba(255,179,92,0.5)",
            scale: interpolate(frame, [0, 30], [1.6, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
              output: "perceptual-scale",
            }),
            opacity: interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          1
        </Interactive.Div>
        <Reveal delay={28} style={{ fontFamily: serif, fontWeight: 300, fontSize: 96, color: COLORS.paper, marginTop: 20 }}>
          Michelin-stjerne
        </Reveal>
        <Reveal delay={42} style={{ fontFamily: sans, fontSize: 44, letterSpacing: 10, color: COLORS.muted, marginTop: 30 }}>
          GUIDEN 2026
        </Reveal>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
