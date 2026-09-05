export function Axes() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 text-2xs tracking-[0.14em] text-subtle uppercase">
      <p className="absolute top-24 left-1/2 -translate-x-1/2 md:top-20">Perspective</p>
      <p className="absolute bottom-3 left-1/2 -translate-x-1/2">Inversion</p>
      <p className="absolute top-1/2 left-3 origin-left -translate-y-1/2 -rotate-90">
        Decomposition
      </p>
      <p className="absolute top-1/2 right-3 origin-right -translate-y-1/2 rotate-90">
        Composition
      </p>
    </div>
  );
}
