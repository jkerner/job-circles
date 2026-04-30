/**
 * LogoMark — SVG recreation of the Job Circles logo mark.
 * Transparent background: floats cleanly on any dark surface.
 *
 * Structure:
 *   1. Dark base ring (connector / outline)
 *   2. 4 coloured arc segments, each 90° centred on its figure
 *   3. Small dark connector dots at the 4 junction points
 *   4. Coloured head circles on top
 */
import Svg, { Circle, Path, G } from 'react-native-svg';

interface LogoMarkProps {
  size?: number;
}

const TEAL   = '#2BBFB0';
const CORAL  = '#F06B6B';
const PURPLE = '#9B79CF';
const GOLD   = '#F5B942';
const DARK   = '#0f1118'; // connector / ring base colour

const CX = 60;
const CY = 60;
const R  = 33; // radius of the ring path centre

function toRad(d: number) { return (d * Math.PI) / 180; }

function pt(angle: number, radius = R) {
  return {
    x: CX + radius * Math.cos(toRad(angle)),
    y: CY + radius * Math.sin(toRad(angle)),
  };
}

/**
 * SVG arc path. Always draws the SHORT clockwise arc (90°) from a1 to a2.
 * Both angles should be 90° apart going clockwise.
 */
function arc(a1: number, a2: number): string {
  const p1 = pt(a1);
  const p2 = pt(a2);
  // 90° arc, clockwise, small arc
  return `M ${p1.x.toFixed(3)} ${p1.y.toFixed(3)} A ${R} ${R} 0 0 1 ${p2.x.toFixed(3)} ${p2.y.toFixed(3)}`;
}

// Each figure: angle on the ring, colour
const FIGURES = [
  { angle: -90, color: TEAL   }, // top
  { angle:   0, color: PURPLE }, // right
  { angle:  90, color: GOLD   }, // bottom
  { angle: 180, color: CORAL  }, // left
];

// Each arc segment: 90° centred on the figure (±45° from figure angle)
// from = figure.angle - 45, to = figure.angle + 45 (clockwise)
const ARCS = FIGURES.map((f) => ({
  from: f.angle - 45,
  to:   f.angle + 45,
  color: f.color,
}));

// Junction dots sit at the midpoints between adjacent figures
const JUNCTIONS = [-135, -45, 45, 135];

export function LogoMark({ size = 120 }: LogoMarkProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <G>
        {/* 1. Dark base ring */}
        <Circle
          cx={CX} cy={CY} r={R}
          fill="none"
          stroke={DARK}
          strokeWidth={12}
        />

        {/* 2. Coloured arc segments (90° each, centred on each figure) */}
        {ARCS.map((seg, i) => (
          <Path
            key={i}
            d={arc(seg.from, seg.to)}
            fill="none"
            stroke={seg.color}
            strokeWidth={10}
            strokeLinecap="butt"
          />
        ))}

        {/* 3. Junction connector dots */}
        {JUNCTIONS.map((angle, i) => {
          const p = pt(angle);
          return (
            <G key={i}>
              <Circle cx={p.x} cy={p.y} r={5.5} fill={DARK} />
            </G>
          );
        })}

        {/* 4. Figure heads */}
        {FIGURES.map((fig, i) => {
          const p = pt(fig.angle);
          return (
            <G key={i}>
              <Circle cx={p.x} cy={p.y} r={9}   fill={DARK} />
              <Circle cx={p.x} cy={p.y} r={7}   fill={fig.color} />
            </G>
          );
        })}
      </G>
    </Svg>
  );
}
