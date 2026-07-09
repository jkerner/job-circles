import Svg, { Circle, Path, Ellipse, G } from 'react-native-svg';

interface Props {
  size?: number;
}

/**
 * Cartoon chat avatar — friendly brown woman, Duolingo-style.
 * Used as the assistant bubble avatar in the chat screen.
 */
export function ChatAvatar({ size = 36 }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 60 60">

      {/* ── Hair — natural puff ──────────────────────────────── */}
      {/* Main cloud shape behind the face */}
      <Circle cx="30" cy="14" r="17" fill="#1A0800" />
      <Circle cx="18" cy="18" r="12" fill="#1A0800" />
      <Circle cx="42" cy="18" r="12" fill="#1A0800" />
      {/* Side puffs (give fullness) */}
      <Circle cx="10" cy="28" r="9"  fill="#1A0800" />
      <Circle cx="50" cy="28" r="9"  fill="#1A0800" />

      {/* ── Face ─────────────────────────────────────────────── */}
      <Circle cx="30" cy="35" r="22" fill="#C07A38" />

      {/* ── Ears ─────────────────────────────────────────────── */}
      <Circle cx="9"  cy="35" r="5.5" fill="#C07A38" />
      <Circle cx="51" cy="35" r="5.5" fill="#C07A38" />

      {/* ── Eyes — big Duolingo-style ─────────────────────────── */}
      {/* Left */}
      <Circle cx="21" cy="33" r="8"   fill="white" />
      <Circle cx="21" cy="34" r="5"   fill="#7B3F10" />
      <Circle cx="21" cy="34" r="2.8" fill="#1A0800" />
      <Circle cx="23" cy="31" r="1.6" fill="white"  /> {/* glint */}

      {/* Right */}
      <Circle cx="39" cy="33" r="8"   fill="white" />
      <Circle cx="39" cy="34" r="5"   fill="#7B3F10" />
      <Circle cx="39" cy="34" r="2.8" fill="#1A0800" />
      <Circle cx="41" cy="31" r="1.6" fill="white"  />

      {/* ── Eyebrows ──────────────────────────────────────────── */}
      <Path
        d="M 14 23 Q 21 19 28 22"
        stroke="#1A0800"
        strokeWidth="2.8"
        fill="none"
        strokeLinecap="round"
      />
      <Path
        d="M 32 22 Q 39 19 46 23"
        stroke="#1A0800"
        strokeWidth="2.8"
        fill="none"
        strokeLinecap="round"
      />

      {/* ── Nose ─────────────────────────────────────────────── */}
      <Ellipse cx="27" cy="42" rx="2" ry="1.2" fill="#9C5E20" />
      <Ellipse cx="33" cy="42" rx="2" ry="1.2" fill="#9C5E20" />

      {/* ── Smile ────────────────────────────────────────────── */}
      {/* Mouth opening */}
      <Path
        d="M 21 47 Q 30 55 39 47"
        fill="#7B2D00"
      />
      {/* Teeth */}
      <Path
        d="M 22 47 Q 30 51 38 47"
        fill="white"
      />

      {/* ── Blush ────────────────────────────────────────────── */}
      <Circle cx="14" cy="40" r="5" fill="#E07848" opacity="0.22" />
      <Circle cx="46" cy="40" r="5" fill="#E07848" opacity="0.22" />

    </Svg>
  );
}
