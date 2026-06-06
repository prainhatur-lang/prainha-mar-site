/**
 * Layered CSS sunset over the river — no images required.
 * Sky gradient → glowing sun → water reflection → horizon haze.
 */
export function SunsetBackdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {/* Sky */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #07191c 0%, #143a3d 26%, #5a6a4f 46%, #c98a3f 64%, #e7873a 76%, #df5a35 88%, #b3411c 100%)",
        }}
      />
      {/* Sun glow */}
      <div
        className="sun-glow absolute left-1/2 top-[52%] aspect-square w-[120vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,236,184,0.95) 0%, rgba(248,196,108,0.7) 14%, rgba(231,135,58,0.35) 30%, rgba(223,90,53,0.08) 48%, transparent 62%)",
        }}
      />
      {/* Sun disc */}
      <div
        className="absolute left-1/2 top-[58%] h-[26vmin] w-[26vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, #fff5dc 0%, #ffe3a6 38%, #f6b860 70%, #ef9a48 100%)",
          boxShadow: "0 0 120px 30px rgba(248,196,108,0.55)",
        }}
      />
      {/* Water */}
      <div
        className="absolute inset-x-0 bottom-0 h-[34%]"
        style={{
          background:
            "linear-gradient(180deg, rgba(179,65,28,0.0) 0%, #9c4a2a 14%, #6f3f33 45%, #133236 100%)",
        }}
      />
      {/* Shimmering reflection column */}
      <div
        className="absolute bottom-0 left-1/2 h-[34%] w-[24vmin] -translate-x-1/2 opacity-70 blur-[2px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,228,168,0.9) 0%, rgba(244,148,72,0.4) 40%, transparent 100%)",
        }}
      />
      {/* Horizon haze */}
      <div
        className="absolute inset-x-0 top-[64%] h-[10%] blur-2xl"
        style={{ background: "rgba(255,221,160,0.35)" }}
      />
      {/* Vignette for legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 30%, transparent 40%, rgba(7,25,28,0.55) 100%)",
        }}
      />
    </div>
  );
}
