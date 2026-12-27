type GameArtProps = {
  gameId: "cornhole" | "giant-jenga" | "giant-connect-four";
  className?: string;
  title: string;
};

export function GameArt({ gameId, className, title }: GameArtProps) {
  if (gameId === "cornhole") {
    return (
      <svg
        viewBox="0 0 320 220"
        className={className}
        role="img"
        aria-label={title}
      >
        <rect width="320" height="220" fill="#EFE6D6" />
        <ellipse cx="160" cy="188" rx="118" ry="16" fill="#D9CBB4" />
        <g transform="translate(38 48) rotate(-8)">
          <rect x="0" y="18" width="118" height="78" rx="4" fill="#C4A574" />
          <rect x="8" y="26" width="102" height="62" rx="2" fill="#D8BC8C" />
          <circle cx="59" cy="48" r="11" fill="#233329" />
          <rect x="10" y="96" width="10" height="28" fill="#8F5724" />
          <rect x="98" y="96" width="10" height="28" fill="#8F5724" />
        </g>
        <g transform="translate(158 42) rotate(7)">
          <rect x="0" y="18" width="118" height="78" rx="4" fill="#B87333" />
          <rect x="8" y="26" width="102" height="62" rx="2" fill="#C9894A" />
          <circle cx="59" cy="48" r="11" fill="#233329" />
          <rect x="10" y="96" width="10" height="28" fill="#6E431C" />
          <rect x="98" y="96" width="10" height="28" fill="#6E431C" />
        </g>
        <circle cx="78" cy="168" r="8" fill="#233329" />
        <circle cx="98" cy="174" r="8" fill="#B87333" />
        <circle cx="214" cy="170" r="8" fill="#233329" />
        <circle cx="234" cy="164" r="8" fill="#B87333" />
      </svg>
    );
  }

  if (gameId === "giant-jenga") {
    return (
      <svg
        viewBox="0 0 320 220"
        className={className}
        role="img"
        aria-label={title}
      >
        <rect width="320" height="220" fill="#EFE6D6" />
        <ellipse cx="160" cy="196" rx="70" ry="12" fill="#D9CBB4" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((row) => {
          const y = 168 - row * 16;
          const odd = row % 2 === 1;
          return (
            <g key={row}>
              {odd ? (
                <>
                  <rect x="118" y={y} width="28" height="14" fill="#C4A574" />
                  <rect x="146" y={y} width="28" height="14" fill="#B87333" />
                  <rect x="174" y={y} width="28" height="14" fill="#A56B32" />
                </>
              ) : (
                <>
                  <rect x="112" y={y} width="96" height="14" fill="#C9894A" />
                  <rect x="112" y={y} width="96" height="3" fill="#E2C49A" />
                </>
              )}
            </g>
          );
        })}
        <rect x="232" y="148" width="46" height="36" rx="3" fill="#8F5724" />
        <rect x="238" y="154" width="34" height="8" fill="#C4A574" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 220"
      className={className}
      role="img"
      aria-label={title}
    >
      <rect width="320" height="220" fill="#EFE6D6" />
      <ellipse cx="160" cy="198" rx="78" ry="12" fill="#D9CBB4" />
      <rect x="92" y="36" width="136" height="148" rx="6" fill="#8F5724" />
      <rect x="102" y="46" width="116" height="128" rx="3" fill="#C4A574" />
      {[0, 1, 2, 3, 4, 5].map((col) =>
        [0, 1, 2, 3, 4].map((row) => (
          <circle
            key={`${col}-${row}`}
            cx={118 + col * 17}
            cy={64 + row * 22}
            r="7"
            fill={
              (col + row) % 3 === 0
                ? "#233329"
                : (col + row) % 3 === 1
                  ? "#B87333"
                  : "#EFE6D6"
            }
          />
        )),
      )}
      <rect x="84" y="180" width="28" height="10" rx="2" fill="#6E431C" />
      <rect x="208" y="180" width="28" height="10" rx="2" fill="#6E431C" />
    </svg>
  );
}
