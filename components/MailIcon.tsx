"use client";

import { useEffect, useRef } from "react";

// The flap's three shapes: folded down (closed), lying flat, and flipped up (open)
const CLOSED = "M 2.01 22.43 C 8.36 27.93 17.68 27.95 25.71 30.42 C 28.87 31.40 32.46 30.66 35.76 30.42 C 38.91 30.20 41.59 28.15 44.07 26.20 C 52.27 19.71 60.76 12.88 65.26 3.46";
const FLAT = "M 2.01 22.43 C 6.32 21.14 14.87 18.58 21.56 16.57 C 24.19 15.78 27.68 14.74 30.77 13.81 C 33.73 12.92 36.75 12.01 39.56 11.17 C 48.88 8.38 58.53 5.48 65.26 3.46";
const OPEN = "M 2.01 22.43 C 3.07 10.29 10.38 3.58 14.91 -5.59 C 16.70 -9.20 20.03 -10.75 22.80 -12.78 C 25.44 -14.71 29.01 -13.81 32.35 -12.87 C 43.44 -9.75 54.98 -6.36 65.26 3.46";

/**
 * Hand-drawn envelope from the live site (stroke only).
 * The flap opens and closes on a loop; it pauses for visitors who prefer reduced motion.
 */
export default function MailIcon() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current?.pauseAnimations();
  }, []);

  return (
    <svg ref={ref} className="mail-icon" viewBox="0 0 125 125" aria-hidden="true">
      <g
        transform="translate(23.1 38)"
        fill="none"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeMiterlimit="10"
      >
        {/* envelope body and the two bottom folds */}
        <path d="M 5.413 13.639 C 1.337 15.913 0.823 17.411 0 21.993 C 0 27.113 0.487 29.775 1.104 32.605 C 2.566 39.309 4.417 45.927 6.631 52.427 C 7.833 55.941 9.348 59.682 12.536 61.606 C 16.098 63.756 20.634 62.996 24.71 62.123 C 38.746 59.116 52.668 55.586 66.444 51.549 C 69.762 50.579 73.264 49.452 75.484 46.811 C 78.656 43.033 78.174 37.504 77.519 32.621 C 76.572 25.577 75.63 18.532 74.683 11.494 C 74.369 9.144 74.017 6.702 72.68 4.741 C 70.228 1.151 65.34 0.294 60.983 0.068 C 46.795 -0.67 26.253 4.741 14.074 9.866 Z M 26.794 30.885 C 21.14 40.006 17.094 50.078 14.886 60.528 M 44.122 26.475 C 56.822 30.597 67.716 38.122 74.598 47.52" />
        {/* the flap: closed → flat → open, hold, → flat → closed, rest */}
        <path d={CLOSED}>
          <animate
            attributeName="d"
            dur="4s"
            repeatCount="indefinite"
            values={[CLOSED, CLOSED, FLAT, OPEN, OPEN, FLAT, CLOSED, CLOSED].join(";")}
            keyTimes="0;0.4;0.48;0.56;0.78;0.86;0.94;1"
            calcMode="spline"
            keySplines="0 0 1 1;0.5 0 1 1;0 0 0.3 1;0 0 1 1;0.5 0 1 1;0 0 0.3 1;0 0 1 1"
          />
        </path>
      </g>
    </svg>
  );
}
