import { CardSkeleton } from "@/components/Skeleton";

export default function EconomyLoading() {
  return (
    <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "2rem 1rem" }}>
      <div style={{ marginBottom: "2rem" }}>
        <div className="skeleton" style={{ height: "2rem", width: "40%", borderRadius: "0.5rem", marginBottom: "0.5rem" }} />
        <div className="skeleton" style={{ height: "1rem", width: "60%", borderRadius: "0.5rem" }} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
        {Array.from({ length: 4 }).map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
