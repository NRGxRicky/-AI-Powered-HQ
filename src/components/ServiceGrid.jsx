import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2, Users, FileText } from 'lucide-react';

export default function ServiceGrid() {
  const items = [
    {
      title: 'Briefs, ordenados en tiempo real.',
      description: 'Toda solicitud entrante aterriza en un solo flujo: sin duplicados, etiquetada y asignada al equipo correcto.',
      gradient: 'linear-gradient(135deg, #ffb2f7 0%, #c0e0ff 60%, #ab9dff 100%)',
      animation: 'triaged',
      href: '/services'
    },
    {
      title: 'Variantes a velocidad de producción.',
      description: 'Genera, evalúa y publica variantes de marca en paralelo, sin perder la dirección creativa.',
      gradient: 'linear-gradient(135deg, #c0e0ff 0%, #ab9dff 60%, #88a2ff 100%)',
      animation: 'progress',
      href: '/services'
    },
    {
      title: 'El equipo correcto, autoensamblado.',
      description: 'Cada proyecto asigna a su propio personal de un banco senior, adaptado al alcance, la calidad y los plazos.',
      gradient: 'linear-gradient(135deg, #88a2ff 0%, #ffb2f7 100%)',
      animation: 'team',
      href: '/services'
    },
    {
      title: 'Resúmenes por IA, siempre frescos.',
      description: 'Cada brief y revisión se resume automáticamente, manteniendo a los interesados alineados sin reuniones de estado.',
      gradient: 'linear-gradient(135deg, #ab9dff 0%, #c0e0ff 100%)',
      animation: 'summary',
      href: '/services'
    }
  ];

  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-6">
      {items.map((item, index) => (
        <a 
          key={index} 
          href={item.href} 
          className="group relative flex flex-col min-h-[360px] overflow-hidden rounded-3xl border border-rule p-6 sm:p-8 transition-all duration-300 hover:scale-[0.99] hover:shadow-soft-lift"
          style={{ background: item.gradient }}
        >
          {/* Mock Widget Animation Container */}
          <div className="flex-1 relative overflow-hidden flex items-center justify-center min-h-[160px]">
            {item.animation === 'triaged' && (
              <div className="relative w-full max-w-[240px] flex flex-col gap-2">
                <div className="bg-white/80 dark:bg-zinc-950/80 backdrop-blur border border-rule/50 rounded-xl p-3 shadow-md transform rotate-[-2deg] translate-x-[-10px] scale-95 opacity-80">
                  <span className="text-[10px] text-accent font-semibold font-mono">NUEVO BRIEF</span>
                  <p className="text-xs font-bold text-fg">Estrategia de rebrand</p>
                </div>
                <div className="bg-white dark:bg-zinc-950 border border-rule rounded-xl p-3 shadow-lg transform rotate-[2deg] translate-x-[10px] z-10">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-emerald-500 font-bold font-mono">ORDENADO</span>
                    <Sparkles className="size-3 text-accent" />
                  </div>
                  <p className="text-xs font-bold text-fg">Video de campaña</p>
                  <p className="text-[10px] text-fg-muted mt-0.5">Asignado a: Equipo de marca</p>
                </div>
              </div>
            )}

            {item.animation === 'progress' && (
              <div className="w-full max-w-[240px] bg-white/95 dark:bg-zinc-950/95 border border-rule rounded-xl p-4 shadow-lg flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <div className="size-6 rounded-full bg-accent/20 flex items-center justify-center">
                    <Sparkles className="size-3.5 text-accent animate-pulse" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-fg">Generando variantes</p>
                    <p className="text-[9px] text-fg-muted font-medium">Procesador de IA activo...</p>
                  </div>
                </div>
                
                {/* Simulated Loading Bar */}
                <div className="w-full bg-fg/5 rounded-full h-1.5 overflow-hidden">
                  <motion.div 
                    animate={{ width: ['0%', '100%'] }} 
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    className="bg-accent h-full"
                  />
                </div>
              </div>
            )}

            {item.animation === 'team' && (
              <div className="flex flex-wrap justify-center gap-2 max-w-[240px]">
                <div className="chip py-1.5 px-3 bg-white dark:bg-zinc-950 font-bold flex items-center gap-1.5 shadow-sm transform -rotate-3">
                  <Users className="size-3 text-accent" />
                  Diseño Senior
                </div>
                <div className="chip py-1.5 px-3 bg-white dark:bg-zinc-950 font-bold flex items-center gap-1.5 shadow-sm transform rotate-3">
                  <CheckCircle2 className="size-3 text-emerald-500" />
                  Estrategia
                </div>
                <div className="chip py-1.5 px-3 bg-white dark:bg-zinc-950 font-bold flex items-center gap-1.5 shadow-sm transform -rotate-1">
                  <Sparkles className="size-3 text-purple-500" />
                  Pod de video
                </div>
              </div>
            )}

            {item.animation === 'summary' && (
              <div className="w-full max-w-[240px] bg-white/90 dark:bg-zinc-950/90 border border-rule rounded-xl p-4 shadow-md flex flex-col gap-2 transform rotate-1">
                <div className="flex items-center gap-2 border-b border-rule pb-2">
                  <FileText className="size-3.5 text-accent" />
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-fg-muted">Resumen de IA</span>
                </div>
                <p className="text-xs font-bold text-fg">Rebrand de prelanzamiento</p>
                <p className="text-[10px] text-fg-muted leading-normal">
                  Duración: 2 semanas. Alcance bloqueado. Corriendo renders. Borradores listos para revisión en Día 5.
                </p>
              </div>
            )}
          </div>

          {/* Text Area */}
          <div className="mt-6 pointer-events-none">
            <h3 className="text-xl leading-tight font-bold -tracking-[0.02em] md:text-2xl text-zinc-950">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-950/70">
              {item.description}
            </p>
          </div>
        </a>
      ))}
    </div>
  );
}
