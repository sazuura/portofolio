export function AmbientBackground() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden [transform:translateZ(0)] [contain:strict]"
      aria-hidden="true"
    >
      <div
        className="absolute rounded-full w-[620px] h-[620px] -top-[120px] -right-[100px] blur-[78px] [transform:translateZ(0)]"
        style={{ background: "var(--orb-1)" }}
      />
      <div
        className="absolute rounded-full w-[540px] h-[540px] top-[32%] -left-[160px] blur-[84px] [transform:translateZ(0)]"
        style={{ background: "var(--orb-2)" }}
      />
      <div
        className="absolute rounded-full w-[520px] h-[520px] -bottom-[140px] -right-[70px] blur-[88px] [transform:translateZ(0)]"
        style={{ background: "var(--orb-3)" }}
      />
    </div>
  );
}
