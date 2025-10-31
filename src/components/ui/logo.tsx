export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 100"
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g transform="translate(0, 5)">
        {/* Crown */}
        <path d="M20 40 L140 40 Q135 20 110 30 L95 15 L80 30 L65 15 L50 30 L35 15 L20 40 Z" stroke="currentColor" strokeWidth="3" fill="none" />
        {/* Diamonds */}
        <circle cx="35" cy="22" r="4" />
        <circle cx="50" cy="37" r="4" />
        <circle cx="65" cy="22" r="4" />
        <circle cx="80" cy= "37" r="4" />
        <circle cx="95" cy="22" r="4" />
        <circle cx="110" cy="37" r="4" />
        <circle cx="125" cy="22" r="4" />
        
        {/* Letter K */}
        <path d="M50 45 L50 100" stroke="currentColor" strokeWidth="8" fill="none" />
        <path d="M100 45 L50 72.5" stroke="currentColor" strokeWidth="8" fill="none" />
        <path d="M50 72.5 L100 100" stroke="currentColor" strokeWidth="8" fill="none" />
      </g>
    </svg>
  );
}
