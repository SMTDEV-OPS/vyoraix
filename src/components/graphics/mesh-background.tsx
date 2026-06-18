"use client";

export function MeshBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden mesh-noise"
    >
      <div className="absolute -left-32 top-0 h-[500px] w-[500px] animate-mesh-drift rounded-full bg-vyora-blue/20 blur-[100px]" />
      <div className="absolute -right-32 top-1/4 h-[600px] w-[600px] animate-mesh-drift rounded-full bg-vyora-blue-glow/15 blur-[120px] [animation-delay:5s]" />
      <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] animate-mesh-drift rounded-full bg-vyora-blue-bright/10 blur-[80px] [animation-delay:10s]" />
      <div className="absolute inset-0 bg-gradient-to-b from-vyora-navy-deep via-transparent to-vyora-navy-deep" />
    </div>
  );
}
