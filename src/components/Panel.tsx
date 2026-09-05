import { X } from "lucide-react";
import { FAMILIES, METRIC_BY_ID } from "hummbl-space";
import { useSelectedMark, useTerrainStore } from "@/lib/topography/store";
import { cn } from "@/lib/utils";

export function Panel() {
  const selected = useSelectedMark();
  return selected ? <Dossier /> : <Briefing />;
}

function Briefing() {
  const marks = useTerrainStore((s) => s.marks);
  const select = useTerrainStore((s) => s.select);
  const ranked = [...marks].sort((a, b) => b.scores.topology - a.scores.topology).slice(0, 8);

  return (
    <aside className="flex max-h-full w-full flex-col overflow-hidden rounded-xl bg-card shadow-[var(--shadow-panel)]">
      <div className="border-b border-border px-5 py-4">
        <p className="text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
          Terrain briefing
        </p>
        <h2 className="font-display mt-1 text-2xl leading-tight font-medium tracking-tight text-foreground italic">
          Topography
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          The land is HUMMBL space, not Earth. Height is the Topology Index.
          Countries are synthetic furniture. One observed mark (HUMMBL, LLC)
          sits on the same axes. Sample field except that mark.
        </p>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
        <h3 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Highest relief
        </h3>
        <ol className="mt-3 flex flex-col">
          {ranked.map((c, i) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => select(c.id)}
                className="flex h-11 w-full items-center gap-3 rounded-md px-1 text-left hover:bg-secondary"
              >
                <span className="w-4 font-mono text-[11px] text-subtle">{i + 1}</span>
                <span className="flex-1 truncate text-sm">
                  {c.name}
                  {c.provenance.status === "observed" ? (
                    <span className="ml-2 font-mono text-[10px] tracking-wider text-accent uppercase">
                      observed
                    </span>
                  ) : null}
                </span>
                <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                  {c.scores.topology}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </aside>
  );
}

function Dossier() {
  const selected = useSelectedMark();
  const select = useTerrainStore((s) => s.select);
  if (!selected) return null;
  const { space } = selected;

  return (
    <aside className="flex max-h-full w-full flex-col overflow-hidden rounded-xl bg-card shadow-[var(--shadow-panel)]">
      <div className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
        <div>
          <p className="font-mono text-[11px] tracking-wider text-muted-foreground">
            {selected.kind} · {selected.provenance.status}
          </p>
          <h2 className="font-display mt-1 text-2xl leading-tight font-medium italic">
            {selected.name}
          </h2>
        </div>
        <button
          type="button"
          aria-label="Close"
          className="flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground"
          onClick={() => select(null)}
        >
          <X className="size-4" strokeWidth={1.75} />
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {selected.provenance.status === "observed"
            ? `${selected.name} is an observed ${selected.kind} mark. Rater ${selected.provenance.rater}. ${selected.provenance.notes ?? ""}`
            : `${selected.name} is synthetic furniture from ${selected.provenance.source}. Not a measured national score.`}{" "}
          Position: east {space.x > 0 ? "+" : ""}
          {space.x}, north {space.y > 0 ? "+" : ""}
          {space.y}, relief {space.z}.
        </p>
        <ul className="mt-4 flex flex-col gap-2.5">
          {FAMILIES.map((id) => {
            const def = METRIC_BY_ID[id];
            const value = selected.scores[id];
            return (
              <li key={id} className="grid grid-cols-[2rem_1fr_2rem] items-center gap-2">
                <span className="font-mono text-[11px] tracking-wide text-muted-foreground">
                  {def.short}
                </span>
                <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
                  <div
                    className={cn("h-full rounded-full bg-primary/70")}
                    style={{ width: `${value}%` }}
                  />
                </div>
                <span className="text-right font-mono text-[11px] tabular-nums">
                  {value}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
