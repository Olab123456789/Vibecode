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

export const Chef: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Ambient hue={8} />
      {/* a spotlight cone from above */}
      <AbsoluteFill
        style={{
          background:
            "conic-gradient(from 165deg at 50% -5%, transparent 0deg, rgba(255,215,154,0.18) 15deg, transparent 30deg)",
          opacity: interpolate(frame, [0, 25], [0, 1], { extrapolateRight: "clamp" }),
        }}
      />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 100px" }}>
        <Reveal delay={8} style={{ fontFamily: sans, fontSize: 40, letterSpacing: 12, color: COLORS.muted }}>
          KOKK OG EIER
        </Reveal>
        <Interactive.Div
          name="Chef name"
          style={{
            fontFamily: serif,
            fontWeight: 600,
            fontSize: 130,
            lineHeight: 1,
            color: COLORS.paper,
            marginTop: 40,
            scale: interpolate(frame, [15, 60], [0.9, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            opacity: interpolate(frame, [15, 35], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Christopher
          <br />
          Haatuft
        </Interactive.Div>
        <Reveal
          delay={55}
          style={{ fontFamily: serif, fontStyle: "italic", fontWeight: 300, fontSize: 56, color: COLORS.light, marginTop: 50 }}
        >
          «larger than life»
        </Reveal>
        <div style={{ display: "flex", gap: 24, marginTop: 80 }}>
          {["Chef's table", "Farm to table"].map((t, i) => (
            <Reveal
              key={t}
              delay={80 + i * 10}
              style={{
                fontFamily: sans,
                fontSize: 44,
                color: COLORS.night,
                background: COLORS.light,
                borderRadius: 60,
                padding: "18px 40px",
                boxShadow: "0 0 30px rgba(255,179,92,0.6)",
              }}
            >
              {t}
            </Reveal>
          ))}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
