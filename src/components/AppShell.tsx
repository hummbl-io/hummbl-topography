import { Axes } from "./Axes";
import { FieldControls } from "./FieldControls";
import { Mark } from "./Mark";
import { Panel } from "./Panel";
import { SearchBar } from "./SearchBar";
import { Terrain } from "./Terrain";
import { useSelectedMark, useTerrainStore } from "@/lib/topography/store";

export function AppShell() {
  const selected = useSelectedMark();

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-background text-foreground">
      <Terrain />
      <Axes />

      <header className="pointer-events-none absolute inset-x-0 top-0 z-20 p-3 md:p-4">
        <div className="flex items-center gap-2 md:grid md:grid-cols-[auto_1fr_auto] md:gap-4">
          <Wordmark />
          <div className="hidden justify-self-center md:block">
            <FieldControls />
          </div>
          <div className="pointer-events-auto min-w-0 flex-1 md:w-64 md:flex-none">
            <SearchBar />
          </div>
        </div>
        <div className="mt-2 md:hidden">
          <FieldControls />
        </div>
      </header>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-3 md:inset-y-0 md:top-24 md:right-auto md:bottom-0 md:left-0 md:flex md:w-[min(100%,22rem)] md:flex-col md:justify-end md:p-4">
        <div className={selected ? "pointer-events-auto md:block" : "pointer-events-auto hidden md:block"}>
          <Panel />
        </div>
      </div>
    </div>
  );
}

function Wordmark() {
  const select = useTerrainStore((s) => s.select);
  return (
    <button
      type="button"
      className="pointer-events-auto flex shrink-0 items-center gap-2 rounded-xl bg-card px-2.5 py-2 shadow-[var(--shadow-panel)]"
      onClick={() => select(null)}
    >
      <span className="text-accent">
        <Mark className="size-7" />
      </span>
      <div className="leading-tight text-left">
        <p className="text-2xs tracking-[0.18em] text-muted-foreground uppercase">HUMMBL</p>
        <p className="font-display text-lg leading-none font-medium tracking-tight italic">
          Topography
        </p>
      </div>
      <span className="ml-1 rounded-full bg-secondary px-2 py-0.5 font-mono text-2xs tracking-wider text-muted-foreground">
        v0.0.1
      </span>
    </button>
  );
}
