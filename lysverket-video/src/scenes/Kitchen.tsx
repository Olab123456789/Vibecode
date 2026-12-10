import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Ambient } from "../Ambient";
import { Reveal } from "../Reveal";
import { COLORS, sans, serif } from "../theme";

const INGREDIENTS = [
  "Blåfinnet tunfisk",
  "Rødbete",
  "Tigermelk",
  "Pepperrot",
  "Planteplanktonolje",
];

export const Kitchen: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Ambient hue={-10} />
      <AbsoluteFill style={{ padding: "220px 100px", justifyContent: "center" }}>
        <Reveal
          delay={0}
          style={{ fontFamily: serif, fontWeight: 600, fontSize: 120, lineHeight: 1.02, color: COLORS.paper }}
        >
          Norske råvarer.
        </Reveal>
        <Reveal
          delay={12}
          style={{
            fontFamily: serif,
            fontWeight: 300,
            fontStyle: "italic",
            fontSize: 120,
            lineHeight: 1.02,
            color: COLORS.light,
            textShadow: "0 0 40px rgba(255,179,92,0.5)",
          }}
        >
          Moderne vri.
        </Reveal>
        <div
          style={{
            height: 3,
            background: COLORS.light,
            margin: "70px 0 60px",
            width: `${interpolate(frame, [30, 70], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}%`,
            boxShadow: "0 0 20px rgba(255,179,92,0.8)",
          }}
        />
        <Reveal
          delay={45}
          style={{ fontFamily: sans, fontSize: 36, letterSpacing: 8, color: COLORS.muted, marginBottom: 30 }}
        >
          CRUDO PÅ MENYEN
        </Reveal>
        {INGREDIENTS.map((item, i) => (
          <Reveal
            key={item}
            delay={60 + i * 14}
            style={{
              fontFamily: sans,
              fontWeight: 600,
              fontSize: 64,
              color: COLORS.paper,
              lineHeight: 1.45,
              display: "flex",
              alignItems: "center",
              gap: 30,
            }}
          >
            <span
              style={{
                width: 18,
                height: 18,
                borderRadius: 9,
                background: COLORS.warm,
                boxShadow: "0 0 18px rgba(255,179,92,1)",
              }}
            />
            {item}
          </Reveal>
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
