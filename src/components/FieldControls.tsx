import { useTerrainStore } from "@/lib/topography/store";
import { cn } from "@/lib/utils";

export function FieldControls() {
  const showFurniture = useTerrainStore((s) => s.showFurniture);
  const fieldSource = useTerrainStore((s) => s.fieldSource);
  const setShowFurniture = useTerrainStore((s) => s.setShowFurniture);
  const setFieldSource = useTerrainStore((s) => s.setFieldSource);

  return (
    <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1 rounded-xl bg-card p-1 shadow-[var(--shadow-panel)]">
      <Toggle
        on={showFurniture}
        label="Furniture"
        title="Draw synthetic country marks"
        onClick={() => setShowFurniture(!showFurniture)}
      />
      <Toggle
        on={fieldSource === "observed"}
        label="Observed land"
        title="Rebuild relief from observed marks only"
        onClick={() => setFieldSource(fieldSource === "observed" ? "all" : "observed")}
      />
    </div>
  );
}

function Toggle({
  on,
  label,
  title,
  onClick,
}: {
  on: boolean;
  label: string;
  title: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      title={title}
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        "rounded-lg px-2.5 py-1.5 font-mono text-[10px] tracking-wider uppercase",
        on ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground",
      )}
    >
      {label}
    </button>
  );
}
