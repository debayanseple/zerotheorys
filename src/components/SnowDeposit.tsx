import { useId } from "react";

type SnowDepositProps = {
  /** Relative scale of the piles — pick by card size. */
  size?: "sm" | "md" | "lg";
  className?: string;
};

/*
  A snow cap along the top of the corner: flush with the card's top edge, thickest
  at the corner, with a few rounded lobes along its underside and a soft toe.
  Crisp silhouette + a shadow underneath so it reads as material, not glare.
  y = 0 is the card's top edge. viewBox: x 0..100, y 0..40.
*/
const CAPS = {
  left: {
    body:
      "M0 0 L84 0 C84 4 81 7 76 7 C71 7 69 4 64 5 C58 6 56 11 49 11 C42 11 40 6 33 7 C26 8 24 16 16 17 C9 18 5 16 0 22 Z",
    /* tiny bits of snow that have settled just under the lobes */
    specks: [
      [52, 15, 1.6],
      [30, 21, 1.3],
      [12, 26, 1.8],
    ],
  },
  right: {
    body:
      "M0 0 L70 0 C70 4 67 7 62 7 C57 7 55 3.5 50 4.5 C45 5.5 43 10 36 10 C29 10 27 5.5 20 6.5 C13 7.5 10 14 4 15 C1.5 15.5 0.5 11 0 16 Z",
    specks: [
      [42, 14, 1.4],
      [22, 11, 1.2],
      [7, 19, 1.7],
    ],
  },
} as const;

const SIZES = {
  sm: { w: "62px", h: "26px" },
  md: { w: "86px", h: "34px" },
  lg: { w: "116px", h: "44px" },
} as const;

export default function SnowDeposit({ size = "md", className = "" }: SnowDepositProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const body = `snow-body-${uid}`;
  const s = SIZES[size];

  return (
    <span aria-hidden="true" className={`pointer-events-none absolute inset-0 z-20 ${className}`}>
      {(["left", "right"] as const).map((side) => (
        <span
          key={side}
          className={`snow-drift absolute top-0 ${side === "left" ? "left-0" : "right-0 -scale-x-100 snow-drift-alt"}`}
          style={{ width: s.w, height: s.h }}
        >
          <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="h-full w-full overflow-visible">
            <defs>
              <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--snow-bright)" />
                <stop offset="45%" stopColor="var(--snow-body)" />
                <stop offset="100%" stopColor="var(--snow-shade)" />
              </linearGradient>
            </defs>
            <path d={CAPS[side].body} fill={`url(#${body})`} />
            {/* settled bits under the lobes */}
            <g fill="var(--snow-bright)" opacity="0.85">
              {CAPS[side].specks.map(([cx, cy, r], i) => (
                <circle key={i} cx={cx} cy={cy} r={r} />
              ))}
            </g>
          </svg>
        </span>
      ))}

      {/* twinkling glints on the snow */}
      <span className="snow-glint" style={{ left: "5%", top: "6px", width: "3px", height: "3px" }} />
      <span
        className="snow-glint"
        style={{ right: "6%", top: "4px", width: "2px", height: "2px", animationDelay: "1.7s" }}
      />
    </span>
  );
}
