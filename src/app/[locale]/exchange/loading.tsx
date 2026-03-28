import { ExchangeSkeleton } from "@/components/Skeleton";
import { Skeleton } from "@/components/Skeleton";

export default function ExchangeLoading() {
  return (
    <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "2rem 1rem" }}>
      <div style={{ marginBottom: "2rem" }}>
        <Skeleton height="2rem" width="50%" style={{ marginBottom: "0.5rem" }} />
        <Skeleton height="1rem" width="65%" />
      </div>
      <ExchangeSkeleton />
      <div style={{ marginTop: "2rem" }}>
        <Skeleton height="1.25rem" width="30%" style={{ marginBottom: "1rem" }} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "0.75rem" }}>
          {Array.from({ length: 9 }).map((_, i) => (
            <Skeleton key={i} height="80px" />
          ))}
        </div>
      </div>
    </div>
  );
}
