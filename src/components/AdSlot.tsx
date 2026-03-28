interface AdSlotProps {
  id: string;
  className?: string;
}

export default function AdSlot({ id, className }: AdSlotProps) {
  return (
    <div
      id={`ad-slot-${id}`}
      className={className}
      style={{
        minHeight: "90px",
        backgroundColor: "var(--surface2)",
        border: "1px dashed var(--border)",
        borderRadius: "0.5rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "var(--muted)",
        fontSize: "0.75rem",
      }}
      aria-label="Advertisement"
    >
      <span>Advertisement</span>
    </div>
  );
}
