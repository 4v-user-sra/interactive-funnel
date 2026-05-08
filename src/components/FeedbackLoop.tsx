import { motion } from 'motion/react';

export default function FeedbackLoop() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
      
      {/* 
        The SVG viewbox uses percentage coordinates for easy responsive positioning.
        Path:
        (1) Retenção: Left side of funnel (approx x=25%) and vertical center (y=50%).
        Moves left to x=10%, y=50%
        Drops down to y=85%
        Moves right to x=40% (Receita) -> x=60% (Mídia) -> x=85% (Alcance)
        Moves up to y=50%
        Moves left to Exposição (approx x=75%)
      */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full opacity-60">
        <path
          d="M 25 50 L 10 50 L 10 85 L 90 85 L 90 50 L 75 50"
          vectorEffect="non-scaling-stroke"
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <motion.path
          d="M 25 50 L 10 50 L 10 85 L 90 85 L 90 50 L 75 50"
          vectorEffect="non-scaling-stroke"
          fill="none"
          stroke="#ff0000"
          strokeWidth="2"
          strokeDasharray="8 8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ strokeDashoffset: 160 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
          style={{ filter: "drop-shadow(0 0 8px rgba(255,0,0,0.8))" }}
        />
      </svg>

      {/* Nodes / Flow Indicators */}
      <div className="absolute left-[20%] top-[85%] -translate-x-1/2 -translate-y-1/2 group pointer-events-auto">
        <div className="absolute inset-0 bg-red-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <div className="relative bg-[#050000]/80 border border-white/10 rounded-2xl px-4 py-2 backdrop-blur-xl shadow-[0_10px_30px_-10px_rgba(255,0,0,0.15)]">
          <span className="text-[10px] md:text-xs uppercase tracking-wider text-red-300 font-mono flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_#ff0000]" />
            Receita
          </span>
        </div>
      </div>

      <div className="absolute left-[50%] top-[85%] -translate-x-1/2 -translate-y-1/2 group pointer-events-auto">
        <div className="absolute inset-0 bg-white/5 blur-2xl rounded-full" />
        <div className="relative bg-[#050000]/90 border border-white/10 rounded-[2rem] p-1.5 backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.08),_0_15px_40px_-15px_rgba(255,0,0,0.2)] flex items-center gap-3 w-[180px] md:w-[240px] justify-between">
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-[calc(2rem-0.375rem)] bg-white/5 flex items-center justify-center border border-white/5 text-gray-400">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 md:w-5 md:h-5">
              <path d="M12 12c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4zm6-2c2.2 0 4-1.8 4-4s-1.8-4-4-4-4 1.8-4 4 1.8 4 4 4z" />
            </svg>
          </div>
          <div className="flex flex-col items-center justify-center -space-y-1">
            <span className="text-[8px] md:text-[10px] text-gray-500 uppercase tracking-widest font-mono">Reinvestir</span>
            <span className="text-xs md:text-sm font-medium text-white font-sans whitespace-nowrap">Mídia Paga</span>
          </div>
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-[calc(2rem-0.375rem)] bg-white/5 flex items-center justify-center border border-white/5 text-gray-400">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 md:w-5 md:h-5">
              <path d="M11.99 13.9v-3.72h9.36c.14.63.25 1.22.25 2.05 0 5.71-3.83 9.77-9.6 9.77-5.52 0-10-4.48-10-10S6.48 2 12 2c2.7 0 4.96.99 6.69 2.61l-2.84 2.76c-.72-.68-1.98-1.48-3.85-1.48-3.31 0-6.01 2.75-6.01 6.12s2.7 6.12 6.01 6.12c3.83 0 5.24-2.65 5.5-4.22h-5.51z" />
            </svg>
          </div>
        </div>
      </div>

      <div className="absolute left-[80%] top-[85%] -translate-x-1/2 -translate-y-1/2 group pointer-events-auto">
        <div className="absolute inset-0 bg-red-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <div className="relative bg-[#050000]/80 border border-white/10 rounded-2xl px-4 py-2 backdrop-blur-xl shadow-[0_10px_30px_-10px_rgba(255,0,0,0.15)]">
          <span className="text-[10px] md:text-xs uppercase tracking-wider text-red-300 font-mono flex items-center gap-2">
            Alcance Total
            <div className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_#ff0000]" />
          </span>
        </div>
      </div>

    </div>
  );
}
