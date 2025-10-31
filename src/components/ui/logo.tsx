export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Crown */}
      <path d="M15 45 C 15 42, 85 42, 85 45 L 82 48 L 18 48 Z" />
      <path d="M50 10 L 60 30 L 75 25 L 70 40 L 85 45 L 50 45 Z" />
      <path d="M50 10 L 40 30 L 25 25 L 30 40 L 15 45 L 50 45 Z" />
      
      {/* K Letter */}
      <path d="M25 55 L 25 95 L 20 95 C 15 95, 15 90, 20 90 L 20 60 L 25 55 Z" />
      <path d="M25 72 L 75 50" stroke="currentColor" strokeWidth="6" fill="none" />
      <path d="M45 80 L 75 95" stroke="currentColor" strokeWidth="6" fill="none" />
      <path d="M 75 95 C 80 95, 80 90, 75 90" stroke="currentColor" strokeWidth="2" fill="none" />
    </svg>
  );
}
