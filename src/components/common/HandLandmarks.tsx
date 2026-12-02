import { cn } from '@/lib/utils';

/**
 * An open hand drawn as 21 tracked points (the layout hand-tracking models use):
 * "the camera sees landmarks, not a face". Decorative; the parent labels it.
 */
const POINTS: [number, number][] = [
  [100, 222], // 0 wrist
  [70, 202],
  [48, 177],
  [35, 152],
  [25, 130], // thumb
  [72, 140],
  [66, 105],
  [62, 80],
  [59, 58], // index
  [96, 135],
  [95, 96],
  [94, 68],
  [93, 44], // middle
  [120, 140],
  [124, 104],
  [127, 78],
  [129, 57], // ring
  [140, 150],
  [149, 122],
  [155, 102],
  [160, 84], // pinky
];

const BONES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [0, 5],
  [5, 6],
  [6, 7],
  [7, 8],
  [5, 9],
  [9, 10],
  [10, 11],
  [11, 12],
  [9, 13],
  [13, 14],
  [14, 15],
  [15, 16],
  [13, 17],
  [0, 17],
  [17, 18],
  [18, 19],
  [19, 20],
];

export function HandLandmarks({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 250"
      aria-hidden="true"
      focusable="false"
      className={cn('text-white', className)}
    >
      <g stroke="currentColor" strokeOpacity={0.55} strokeWidth={2.5} strokeLinecap="round">
        {BONES.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={POINTS[a][0]}
            y1={POINTS[a][1]}
            x2={POINTS[b][0]}
            y2={POINTS[b][1]}
          />
        ))}
      </g>
      <g fill="currentColor">
        {POINTS.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 5 : 4} />
        ))}
      </g>
    </svg>
  );
}
