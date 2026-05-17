export default function AuroraBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Blob 1 — violet */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.4) 0%, transparent 70%)",
          top: "10%",
          left: "-5%",
          animation: "aurora-1 12s ease-in-out infinite",
        }}
      />
      {/* Blob 2 — cyan */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full opacity-15"
        style={{
          background:
            "radial-gradient(circle, rgba(6,182,212,0.3) 0%, transparent 70%)",
          bottom: "5%",
          right: "-8%",
          animation: "aurora-2 14s ease-in-out infinite",
        }}
      />
      {/* Blob 3 — deep purple */}
      <div
        className="absolute w-[700px] h-[700px] rounded-full opacity-12"
        style={{
          background:
            "radial-gradient(circle, rgba(168,85,247,0.3) 0%, transparent 70%)",
          top: "50%",
          left: "30%",
          animation: "aurora-3 16s ease-in-out infinite",
        }}
      />

      {/* Subtle grain/dot overlay for texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "3px 3px",
        }}
      />
    </div>
  );
}
