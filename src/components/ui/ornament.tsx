export function Ornament({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1000 100"
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M0 51h250c-25 0-25-2-25-2s31-4 46-21c11-12 11-28-5-28s-22 11-22 11c0-13 13-21 26-21s26 8 26 21c0 0 7-11 22-11s-21 16 5 28c-15 17-46 21-46 21s0 2 25 2h440c25 0 25-2 25-2s-31-4-46-21c-11-12-11-28 5-28s22 11 22 11c0-13-13-21-26-21s-26 8-26 21c0 0-7-11-22-11s-21 16-5 28c15 17 46 21 46 21s0 2-25 2h250" stroke="currentColor" strokeWidth="2" fill="none" />
      <path d="M440 20a10 10 0 0 1 20 0v10h-20zM470 20a10 10 0 0 0-20 0v10h20zM450 10a10 10 0 0 1 0 20a10 10 0 0 1 0-20z" />
      <path d="M445 30h10v10h-10z" />
      <circle cx="450" cy="20" r="3" fill="currentColor" />
      <path d="M450 30c-5 0-10 5-10 10h20c0-5-5-10-10-10z" />
      <path d="M460 30h10v10h-10z" />
      <path d="M500 40c-10 0-15 10-25 10s-15-10-25-10 15 10 25 10 15-10 25-10z" />
    </svg>
  );
}
