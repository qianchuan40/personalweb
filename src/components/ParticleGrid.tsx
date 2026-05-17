interface Props {
  className?: string;
}

export default function ParticleGrid({ className = "" }: Props) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(139,92,246,0.8) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          animation: "grid-scroll 20s linear infinite",
        }}
      />
      {/* Larger accent dots — sparse */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(168,85,247,0.6) 2px, transparent 2px)",
          backgroundSize: "120px 120px",
          backgroundPosition: "20px 20px",
          animation: "grid-scroll 30s linear infinite",
        }}
      />
    </div>
  );
}
