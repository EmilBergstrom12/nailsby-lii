type Props = {
  rating: number;
  size?: number;
};

export function StarRating({ rating, size = 16 }: Props) {
  return (
    <div className="flex items-center gap-1" aria-label={`${rating} av 5 stjärnor`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < rating;
        return (
          <svg
            key={i}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            aria-hidden
            className="drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]"
          >
            <defs>
              <linearGradient id={`star-grad-${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="45%" stopColor="#efeff3" />
                <stop offset="100%" stopColor="#c98a8e" />
              </linearGradient>
            </defs>
            <path
              d="M12 2.5l2.95 6.27 6.55.78-4.85 4.59 1.36 6.86L12 17.6l-6.01 3.4 1.36-6.86L2.5 9.55l6.55-.78L12 2.5z"
              fill={filled ? `url(#star-grad-${i})` : "transparent"}
              stroke={filled ? "rgba(201,138,142,0.6)" : "rgba(184,155,134,0.35)"}
              strokeWidth="1"
            />
          </svg>
        );
      })}
    </div>
  );
}
