import { motion } from 'motion/react';
import { FUNNEL_DATA } from '../data';

interface DetailsPanelProps {
  activeSegmentId: string | null;
}

export default function DetailsPanel({ activeSegmentId }: DetailsPanelProps) {
  // Sempre asseguramos que existe um dado válido rendendo para que o card nunca fique vazio
  const displayData = FUNNEL_DATA.find((s) => s.id === activeSegmentId) || FUNNEL_DATA[0];

  return (
    <div className="absolute inset-y-0 left-0 md:left-12 h-full w-full md:w-[320px] pointer-events-none p-4 md:p-0 flex flex-col items-start justify-end md:justify-center z-50">
      <div className="w-full pointer-events-auto mb-[15dvh] md:mb-0">
        {/* The Double-Bezel Glassmorphism Card Fixa */}
        <div className="p-1.5 bg-black/40 border border-white/5 rounded-2xl backdrop-blur-3xl shadow-[0_20px_40px_-15px_rgba(255,0,0,0.3)] relative overflow-hidden group min-h-[340px]">
          {/* Subtle top-light gradient */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          
          <motion.div 
            key={displayData.id}
            initial={{ opacity: 0, filter: 'blur(8px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="bg-[#050000]/80 rounded-[calc(1rem-0.375rem)] p-5 md:p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)] border border-white/5 relative z-10 flex flex-col gap-3 md:gap-4 h-full"
          >
            {/* Header */}
            <div className="flex flex-col gap-1.5">
              <div className="inline-flex max-w-fit items-center rounded-full px-2.5 py-0.5 text-[9px] uppercase tracking-[0.2em] font-medium font-mono bg-red-500/10 text-red-400 border border-red-500/20 transition-colors">
                Etapa do Funil
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-white font-sans">
                {displayData.name}
              </h2>
            </div>

            {/* Description */}
            <p className="text-xs text-gray-400 leading-relaxed font-sans">
              {displayData.description}
            </p>

            {/* divider */}
            <div className="h-px w-full bg-gradient-to-r from-white/10 to-transparent" />

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-3 mt-auto">
              {displayData.metrics.map((metric) => (
                <div key={metric.label} className="flex flex-col gap-0.5">
                  <span className="text-[10px] uppercase tracking-wider text-gray-500 font-mono">
                    {metric.label}
                  </span>
                  <span className="text-lg font-mono text-white tracking-tight">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Note */}
            <div className="mt-1 bg-red-950/20 rounded-lg p-3 border border-red-900/30 flex items-start gap-2.5">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1 animate-pulse shrink-0" />
              <p className="text-[11px] text-red-200/70 font-sans leading-relaxed">
                {displayData.note}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
