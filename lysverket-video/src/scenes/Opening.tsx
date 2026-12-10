import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { Ambient } from "../Ambient";
import { COLORS, sans, serif } from "../theme";

const LETTERS = "LYSVERKET".split("");

// Letters switch on one by one, like lamps with a small flicker.
const flicker = (frame: number, start: number) => {
  if (frame < start) return 0.08;
  const t = frame - start;
  if (t < 2) return 1;
  if (t < 4) return 0.3;
  if (t < 6) return 1;
  return 1;
};

export const Opening: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Ambient
        strength={interpolate(frame, [0, 60], [0, 1], {
          extrapolateRight: "clamp",
        })}
      />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
        }}
      >
        <Interactive.Div
          name="Kicker"
          style={{
            fontFamily: sans,
            fontSize: 40,
            letterSpacing: 14,
            color: COLORS.muted,
            marginBottom: 40,
            opacity: interpolate(frame, [8, 30], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          BERGEN
        </Interactive.Div>
        <div style={{ display: "flex" }}>
          {LETTERS.map((l, i) => {
            const on = flicker(frame, 18 + i * 6);
            return (
              <span
                key={i}
                style={{
                  fontFamily: serif,
                  fontWeight: 600,
                  fontSize: 124,
                  color: COLORS.light,
                  opacity: on,
                  textShadow: `0 0 ${on * 40}px rgba(255,179,92,${on * 0.9}), 0 0 ${on * 110}px rgba(255,179,92,${on * 0.5})`,
                }}
              >
                {l}
              </span>
            );
          })}
        </div>
        <Interactive.Div
          name="Tagline"
          style={{
            fontFamily: serif,
            fontWeight: 300,
            fontStyle: "italic",
            fontSize: 56,
            color: COLORS.paper,
            marginTop: 50,
            opacity: interpolate(frame, [80, 105], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            translate: interpolate(frame, [80, 105], ["0px 30px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Der lyset møter maten
        </Interactive.Div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
