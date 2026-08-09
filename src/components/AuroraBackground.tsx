export function AuroraBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-base-950">
      {/* Deep gradient base */}
      <div className="absolute inset-0 bg-gradient-to-b from-base-950 via-base-900 to-base-950" />

      {/* Animated aurora blobs */}
      <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-teal-accent-600/15 blur-[120px] animate-float-slow" />
      <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-emerald-accent-600/12 blur-[140px] animate-float-slower" />
      <div className="absolute bottom-[10%] left-[30%] w-[450px] h-[450px] rounded-full bg-teal-accent-700/10 blur-[100px] animate-float-slow" style={{ animationDelay: '5s' }} />
      <div className="absolute top-[50%] left-[-5%] w-[400px] h-[400px] rounded-full bg-rose-accent-500/8 blur-[110px] animate-float-slower" style={{ animationDelay: '10s' }} />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.015] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' /%3E%3C/svg%3E\")",
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(6,10,16,0.6)_100%)]" />
    </div>
  );
}
