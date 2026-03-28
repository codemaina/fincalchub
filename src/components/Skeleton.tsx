interface SkeletonProps {
  height?: string | number;
  width?: string | number;
  borderRadius?: string;
  style?: React.CSSProperties;
}

export function Skeleton({ height = "1rem", width = "100%", borderRadius = "0.5rem", style }: SkeletonProps) {
  return (
    <div
      className="skeleton"
      style={{ height, width, borderRadius, flexShrink: 0, ...style }}
    />
  );
}

export function CardSkeleton() {
  return (
    <div
      style={{
        backgroundColor: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "0.75rem",
        padding: "1.5rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Skeleton height="1.25rem" width="60%" />
        <Skeleton height="1.25rem" width="20%" />
      </div>
      <Skeleton height="2.5rem" width="40%" />
      <Skeleton height="200px" />
      <Skeleton height="0.75rem" width="50%" />
    </div>
  );
}

export function TableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div
      style={{
        backgroundColor: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "0.75rem",
        overflow: "hidden",
      }}
    >
      <div style={{ backgroundColor: "var(--surface2)", padding: "0.75rem 1rem" }}>
        <Skeleton height="1rem" width="80%" />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            gap: "1rem",
            padding: "0.875rem 1rem",
            borderTop: "1px solid var(--border)",
          }}
        >
          <Skeleton height="1rem" width="15%" />
          <Skeleton height="1rem" width="35%" />
          <Skeleton height="1rem" width="15%" />
          <Skeleton height="1rem" width="15%" />
        </div>
      ))}
    </div>
  );
}

export function ExchangeSkeleton() {
  return (
    <div
      style={{
        backgroundColor: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "0.75rem",
        padding: "2rem",
        maxWidth: "640px",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
      }}
    >
      <Skeleton height="3rem" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
        <Skeleton height="2.5rem" />
        <Skeleton height="2.5rem" />
      </div>
      <Skeleton height="5rem" />
    </div>
  );
}
