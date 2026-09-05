import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useTerrainStore } from "@/lib/topography/store";
import { cn } from "@/lib/utils";

export function SearchBar() {
  const query = useTerrainStore((s) => s.query);
  const setQuery = useTerrainStore((s) => s.setQuery);
  const select = useTerrainStore((s) => s.select);
  const marks = useTerrainStore((s) => s.marks);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return marks
      .filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.id.toLowerCase().includes(q) ||
          c.kind.toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [marks, query]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  function pick(id: string) {
    select(id);
    setQuery(marks.find((c) => c.id === id)?.name ?? "");
    setOpen(false);
    inputRef.current?.blur();
  }

  return (
    <div ref={rootRef} className="relative w-full md:w-64">
      <Search
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        strokeWidth={1.75}
      />
      <Input
        ref={inputRef}
        value={query}
        placeholder="Search marks"
        aria-label="Search country marks"
        className="h-11 bg-card pr-9 pl-9 shadow-[var(--shadow-panel)]"
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setActive((i) => Math.min(i + 1, Math.max(0, matches.length - 1)));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((i) => Math.max(i - 1, 0));
          } else if (e.key === "Enter" && matches[active]) {
            e.preventDefault();
            pick(matches[active].id);
          } else if (e.key === "Escape") {
            setOpen(false);
            inputRef.current?.blur();
          }
        }}
      />
      {query ? (
        <button
          type="button"
          className="absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
          aria-label="Clear search"
          onClick={() => {
            setQuery("");
            inputRef.current?.focus();
          }}
        >
          <X className="size-3.5" strokeWidth={1.75} />
        </button>
      ) : null}
      {open && matches.length > 0 ? (
        <ul
          role="listbox"
          className="absolute top-[calc(100%+6px)] right-0 left-0 z-40 overflow-hidden rounded-lg bg-popover py-1 shadow-[var(--shadow-panel)]"
        >
          {matches.map((c, i) => (
            <li key={c.id}>
              <button
                type="button"
                className={cn(
                  "flex h-11 w-full items-center justify-between gap-3 px-3 text-left text-sm",
                  i === active ? "bg-secondary" : "hover:bg-secondary/70",
                )}
                onMouseEnter={() => setActive(i)}
                onClick={() => pick(c.id)}
              >
                <span className="truncate text-foreground">{c.name}</span>
                <span className="font-mono text-[11px] tracking-wider text-muted-foreground">
                  {c.kind}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
