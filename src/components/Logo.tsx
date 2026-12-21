import { Link } from "react-router-dom";

interface LogoProps {
  showText?: boolean;
  onClick?: () => void;
}

function Logo({ showText = true, onClick }: LogoProps) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="Nexa home"
      className="flex items-center gap-0.5 rounded-lg focus-visible:ring-2 focus-visible:ring-primary"
    >
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="nexa-line"
            gradientUnits="userSpaceOnUse"
            x1="8"
            y1="8"
            x2="32"
            y2="32"
          >
            <stop stopColor="#A78BFA" />
            <stop offset="1" stopColor="#C4B5FD" />
          </linearGradient>
        </defs>

        <path
          d="M8 32V8L32 32V8"
          stroke="url(#nexa-line)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <circle cx="8" cy="8" r="4.5" fill="#A78BFA" />
        <circle cx="32" cy="8" r="4.5" fill="#EDE9FE" />
        <circle cx="8" cy="32" r="4.5" fill="#7C3AED" />
        <circle cx="32" cy="32" r="4.5" fill="#C4B5FD" />
      </svg>

      {showText && (
        <span className="text-2xl font-semibold tracking-tight text-text">
          exa
        </span>
      )}
    </Link>
  );
}

export default Logo;
