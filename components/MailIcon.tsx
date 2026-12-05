// The envelope's flap, folded down
const FLAP = "M 2.01 22.43 C 8.36 27.93 17.68 27.95 25.71 30.42 C 28.87 31.40 32.46 30.66 35.76 30.42 C 38.91 30.20 41.59 28.15 44.07 26.20 C 52.27 19.71 60.76 12.88 65.26 3.46";

/** Hand-drawn envelope from the live site (stroke only). */
export default function MailIcon() {
  return (
    <svg className="mail-icon" viewBox="0 0 125 125" aria-hidden="true">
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
        <path d={FLAP} />
      </g>
    </svg>
  );
}
