import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { Ambient } from "../Ambient";
import { Reveal } from "../Reveal";
import { COLORS, sans, serif } from "../theme";

// Octagon outline for Lille Lungegårdsvannet, drawn on with a stroke.
const R = 300;
const points = Array.from({ length: 8 }, (_, i) => {
  const a = (Math.PI / 4) * i + Math.PI / 8;
  return `${R * Math.cos(a)},${R * Math.sin(a)}`;
}).join(" ");
const PERIMETER = 8 * 2 * R * Math.sin(Math.PI / 8);

export const Place: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [0, 60], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.65, 0, 0.35, 1),
  });
  return (
    <AbsoluteFill>
      <Ambient />
      <AbsoluteFill
        style={{ alignItems: "center", paddingTop: 260 }}
      >
        <svg width={760} height={760} viewBox="-380 -380 760 760">
          <defs>
            <clipPath id="oct">
              <polygon points={points} />
            </clipPath>
            <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#13233d" />
              <stop offset="100%" stopColor="#060b16" />
            </linearGradient>
          </defs>
          <g style={{ opacity: draw }} clipPath="url(#oct)">
            <rect x={-380} y={-380} width={760} height={760} fill="url(#water)" />
            {/* reflections of lit windows on the water */}
            {Array.from({ length: 14 }, (_, i) => {
              const y = -260 + i * 40;
              const shift = Math.sin(frame / 12 + i) * 30;
              const w = 80 + ((i * 53) % 140);
              return (
                <rect
                  key={i}
                  x={-w / 2 + shift + ((i * 71) % 160) - 80}
                  y={y}
                  width={w}
                  height={4}
                  rx={2}
                  fill={COLORS.warm}
                  opacity={0.15 + 0.35 * Math.abs(Math.sin(frame / 18 + i * 1.7))}
                />
              );
            })}
          </g>
          <polygon
            points={points}
            fill="none"
            stroke={COLORS.light}
            strokeWidth={5}
            strokeDasharray={PERIMETER}
            strokeDashoffset={PERIMETER * (1 - draw)}
            style={{ filter: "drop-shadow(0 0 14px rgba(255,179,92,0.8))" }}
          />
          {/* the restaurant: a warm point on the shore */}
          <circle
            cx={R * Math.cos(Math.PI / 8 + (Math.PI / 4) * 5) + 0}
            cy={R * Math.sin(Math.PI / 8 + (Math.PI / 4) * 5)}
            r={14 + Math.sin(frame / 6) * 3}
            fill={COLORS.light}
            opacity={interpolate(frame, [55, 70], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
            style={{ filter: "drop-shadow(0 0 24px rgba(255,215,154,1))" }}
          />
        </svg>
        <div style={{ textAlign: "center", padding: "0 100px", marginTop: 70 }}>
          <Reveal
            delay={50}
            style={{ fontFamily: sans, fontSize: 38, letterSpacing: 8, color: COLORS.muted }}
          >
            VED LILLE LUNGEGÅRDSVANNET
          </Reveal>
          <Reveal
            delay={70}
            style={{
              fontFamily: serif,
              fontWeight: 300,
              fontSize: 88,
              lineHeight: 1.1,
              color: COLORS.paper,
              marginTop: 28,
            }}
          >
            Midt i kunstmuseet <span style={{ color: COLORS.light }}>KODE 4</span>
          </Reveal>
          <Reveal
            delay={95}
            style={{ fontFamily: sans, fontSize: 46, color: COLORS.paper, opacity: 0.8, marginTop: 30 }}
          >
            med utsikt over vannet
          </Reveal>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
