interface FormaMonogramProps {
  className?: string;
  strokeWidth?: number;
}

/**
 * Original geometric FA monogram inspired by architectural floor plans,
 * cantilevered roof datums, and structural bearing apertures.
 */
export function FormaMonogram({ className = 'w-7 h-7', strokeWidth = 1.5 }: FormaMonogramProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Perimeter structural frame with threshold break */}
      <path
        d="M3 37V3H37V23"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="square"
      />
      <path
        d="M3 37H21"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="square"
      />
      {/* Architectural F cantilever */}
      <path
        d="M11 31V11H24"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="square"
      />
      <path
        d="M11 20H20"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="square"
      />
      {/* Architectural A diagonal structural plane */}
      <path
        d="M19 31L26.5 11L34 31"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="square"
      />
      <path
        d="M22.5 24H31"
        stroke="#8B7257"
        strokeWidth={strokeWidth}
        strokeLinecap="square"
      />
    </svg>
  );
}
