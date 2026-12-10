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

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Ambient />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 100px" }}>
        <Interactive.Div
          name="Name"
          style={{
            fontFamily: serif,
            fontWeight: 600,
            fontSize: 120,
            color: COLORS.light,
            textShadow: "0 0 40px rgba(255,179,92,0.8)",
            opacity: interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" }),
            letterSpacing: interpolate(frame, [0, 60], [40, 6], {
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          LYSVERKET
        </Interactive.Div>
        <Reveal delay={20} style={{ fontFamily: sans, fontSize: 48, color: COLORS.paper, marginTop: 70 }}>
          Tirsdag–lørdag · 18–23
        </Reveal>
        <Reveal delay={32} style={{ fontFamily: sans, fontSize: 44, color: COLORS.muted, marginTop: 24 }}>
          Rasmus Meyers allé 9, Bergen
        </Reveal>
        <Reveal
          delay={50}
          style={{
            fontFamily: serif,
            fontStyle: "italic",
            fontSize: 56,
            whiteSpace: "nowrap",
            color: COLORS.night,
            background: COLORS.light,
            borderRadius: 80,
            padding: "22px 64px",
            marginTop: 90,
            boxShadow: "0 0 50px rgba(255,179,92,0.7)",
          }}
        >
          Bestill bord · lysverket.no
        </Reveal>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
