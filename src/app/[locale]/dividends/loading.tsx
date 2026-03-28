import { TableSkeleton } from "@/components/Skeleton";
import { Skeleton } from "@/components/Skeleton";

export default function DividendsLoading() {
  return (
    <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "2rem 1rem" }}>
      <div style={{ marginBottom: "2rem" }}>
        <Skeleton height="2rem" width="50%" style={{ marginBottom: "0.5rem" }} />
        <Skeleton height="1rem" width="70%" />
      </div>
      <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 640px", minWidth: 0 }}>
          <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1.5rem" }}>
            <Skeleton height="44px" style={{ flex: 1 }} />
            <Skeleton height="44px" width="100px" />
          </div>
          <TableSkeleton rows={8} />
        </div>
        <div style={{ flex: "0 0 300px", minWidth: "200px" }}>
          <Skeleton height="250px" />
        </div>
      </div>
    </div>
  );
}
