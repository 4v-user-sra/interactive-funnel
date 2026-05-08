import { motion } from 'motion/react';

export default function Header() {
  return (
    <div className="pointer-events-none z-40 max-w-[90vw] md:max-w-2xl flex flex-col items-center text-center">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center gap-3 mb-4 md:mb-6"
      >
        <div className="w-8 md:w-16 h-px bg-gradient-to-r from-transparent to-red-500/50" />
        <div className="px-3 py-1 md:px-4 md:py-1.5 bg-white/5 border border-white/10 rounded-full backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
           <span className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-mono text-white/70">Bowtie Funnel Data System</span>
        </div>
        <div className="w-8 md:w-16 h-px bg-gradient-to-r from-red-500/50 to-transparent" />
      </motion.div>
      
      <motion.div
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-[1.05] font-sans font-medium text-white mb-4">
          A Anatomia do <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-200 drop-shadow-[0_0_15px_rgba(255,0,0,0.5)]">
            Crescimento Exponencial
          </span>
        </h1>
        <p className="text-gray-400 max-w-[500px] mx-auto leading-relaxed text-sm md:text-base font-sans mt-4">
          Mapeamento em tempo real do ecossistema do consumidor, revelando o fluxo da exposição inicial até a retenção e LTV sustentável.
          <br/><br/>
          <strong className="text-white drop-shadow-md">Interação:</strong> Passe o mouse sobre os anéis para inspecionar métricas do gargalo em cada fase.
        </p>
      </motion.div>
    </div>
  );
}
