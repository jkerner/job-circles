/**
 * LogoMark — SVG recreation of the Job Circles logo mark.
 * Transparent background: floats cleanly on any dark surface.
 *
 * 4 stylised figures (teal, coral, purple, gold) arranged in a ring,
 * each with a filled circle head + curved arc body.
 */
import Svg, {
  Circle,
  Path,
  G,
} from 'react-native-svg';

interface LogoMarkProps {
  size?: number;
}

// Colours sampled from the original
const TEAL   = '#2DC5B0';
const CORAL  = '#F06B6B';
const PURPLE = '#9B79CF';
const GOLD   = '#F5B942';
const RING   = '#1a1a2e'; // dark connector ring

const CX = 60; // centre x
const CY = 60; // centre y
const R  = 34; // ring radius (centre of the arc path)

// Positions for the 4 figures, in degrees from 12 o'clock
const FIGURES = [
  { angle: -90, color: TEAL   },   // top
  { angle:  180, color: CORAL  },  // left
  { angle:    0, color: PURPLE },  // right
  { angle:   90, color: GOLD   },  // bottom
];

function toRad(deg: number) { return (deg * Math.PI) / 180; }

function figurePos(angle: number) {
  return {
    x: CX + R * Math.cos(toRad(angle)),
    y: CY + R * Math.sin(toRad(angle)),
  };
}

// Build an arc path from angle a1 to a2 (clockwise), on radius R
function arcPath(a1: number, a2: number, r: number) {
  const p1 = figurePos(a1);
  const p2 = figurePos(a2);
  // always sweep clockwise
  const large = ((a2 - a1 + 360) % 360) > 180 ? 1 : 0;
  return `M ${p1.x} ${p1.y} A ${r} ${r} 0 ${large} 1 ${p2.x} ${p2.y}`;
}

// Arc segments: drawn between consecutive figures
const ARC_SEGS = [
  { from: -90,  to: 180, color: TEAL   },
  { from: 180,  to: 90,  color: CORAL  },
  { from:  90,  to:   0, color: GOLD   },
  { from:   0,  to: -90, color: PURPLE },
];

export function LogoMark({ size = 120 }: LogoMarkProps) {
  const scale = size / 120;

  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <G>
        {/* Outer dark connector ring */}
        <Circle cx={CX} cy={CY} r={R + 5} fill="none" stroke={RING} strokeWidth={10} />

        {/* Coloured arc segments */}
        {ARC_SEGS.map((seg, i) => (
          <Path
            key={i}
            d={arcPath(seg.from, seg.to, R)}
            fill="none"
            stroke={seg.color}
            strokeWidth={10}
            strokeLinecap="round"
          />
        ))}

        {/* Figure heads — filled circles on top */}
        {FIGURES.map((fig, i) => {
          const pos = figurePos(fig.angle);
          return (
            <G key={i}>
              {/* Dark outline ring behind head */}
              <Circle cx={pos.x} cy={pos.y} r={9.5} fill={RING} />
              {/* Coloured head */}
              <Circle cx={pos.x} cy={pos.y} r={7.5} fill={fig.color} />
            </G>
          );
        })}
      </G>
    </Svg>
  );
}
