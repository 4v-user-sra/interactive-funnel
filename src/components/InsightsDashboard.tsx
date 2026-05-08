import { motion } from 'motion/react';
import { FUNNEL_DATA } from '../data';

export default function InsightsDashboard() {
  return (
    <section className="w-full max-w-[1400px] mx-auto px-6 md:px-12 pb-32 pt-8 z-20 relative text-white">
      <div className="flex flex-col gap-12">
        
        {/* Header */}
        <div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tighter mb-4 font-sans">
            Indicadores & <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-300 drop-shadow-[0_0_15px_rgba(255,0,0,0.3)]">Insights</span>
          </h2>
          <p className="text-gray-400 max-w-xl leading-relaxed text-sm">
            Visão consolidada do ciclo de vida e principais gargalos identificados no sistema Bowtie, mapeada da exposição sistêmica ao reinvestimento orgânico.
          </p>
        </div>

        {/* Metrics Timeline / Dashboard */}
        <div className="flex overflow-x-auto pb-6 hide-scrollbar gap-4 md:grid md:grid-cols-7 snap-x">
          {FUNNEL_DATA.map((step, index) => (
            <div 
              key={step.id + '-metric'} 
              className="bg-black/40 border border-white/5 rounded-2xl p-4 md:p-5 flex flex-col gap-4 min-w-[200px] md:min-w-0 snap-start relative group shadow-[0_10px_30px_-15px_rgba(0,0,0,0.5)] hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-red-500/0 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
              
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-white/30 font-mono tracking-widest">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="h-px bg-white/10 flex-1 mx-3" />
              </div>
              
              <h3 className="text-sm font-semibold tracking-tight text-white mb-2 font-sans">{step.name}</h3>
              
              <div className="flex flex-col gap-3 mt-auto">
                {step.metrics.map(m => (
                  <div key={m.label} className="flex flex-col">
                    <span className="text-[9px] uppercase tracking-wider text-gray-500 font-mono">{m.label}</span>
                    <span className="text-base font-mono text-gray-200 tracking-tight">{m.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Separator Divider */}
        <div className="w-full h-px bg-white/5 my-2 relative">
           <div className="absolute left-0 top-0 w-1/4 h-full bg-gradient-to-r from-transparent via-red-500/40 to-transparent blur-sm" />
        </div>

        {/* Insights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {FUNNEL_DATA.map((step, index) => (
            <motion.div 
              key={step.id + '-insight'}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              transition={{ delay: index * 0.05, type: "spring", stiffness: 100, damping: 20 }}
              className="bg-[#050000]/80 border border-white/5 p-1.5 rounded-[1.5rem] relative group shadow-[0_10px_40px_-15px_rgba(255,0,0,0.05)] hover:shadow-[0_20px_40px_-15px_rgba(255,0,0,0.15)] transition-shadow duration-300"
            >
              <div className="bg-black/60 rounded-[calc(1.5rem-0.375rem)] p-6 h-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] border border-white/5 flex flex-col hover:bg-black/80 transition-colors">
                <div className="inline-flex max-w-fit items-center rounded-full px-2.5 py-0.5 text-[9px] uppercase tracking-[0.2em] font-medium font-mono bg-white/5 text-gray-300 border border-white/10 mb-4 transition-colors group-hover:bg-red-500/10 group-hover:text-red-400 group-hover:border-red-500/20">
                  {step.name}
                </div>
                <p className="text-sm text-gray-400 leading-relaxed font-sans flex-1">
                  {step.insight}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
