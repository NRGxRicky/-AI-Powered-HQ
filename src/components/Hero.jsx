import React from 'react';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <section className="relative overflow-hidden w-full py-12 md:py-20 lg:py-24">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none gradient-hero opacity-70"></div>
      <div className="absolute inset-0 pointer-events-none grid-lines opacity-[0.06]"></div>

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center"
        >
          {/* Left Column (Copy & Actions) */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Badge */}
            <motion.div 
              variants={itemVariants}
              className="inline-block rounded-full p-0.5 shadow-soft-lift bg-gradient-to-r from-grad-1 to-grad-2"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-1.5">
                <Sparkles className="size-3.5 text-accent animate-pulse" />
                <span className="text-[11px] font-semibold text-fg tracking-tight uppercase">
                  Nueva actualización disponible
                </span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1 
              variants={itemVariants}
              className="mt-8 font-hero font-extrabold text-fg leading-[0.95] tracking-tight text-5xl sm:text-6xl md:text-7xl lg:text-8xl"
            >
              Ideas in. <br />
              <span className="gradient-text">Brands</span> out. <br />
              Powered by AI
            </motion.h1>

            {/* Description */}
            <motion.p 
              variants={itemVariants}
              className="mt-8 max-w-xl text-lg text-fg-muted leading-relaxed"
            >
              Combinamos inteligencia artificial con creatividad humana para construir identidades de marca audaces, 
              visuales sorprendentes y campañas de alta conversión: más rápido que cualquier agencia tradicional.
            </motion.p>

            {/* CTAs */}
            <motion.div 
              variants={itemVariants}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a href="/contact" className="btn-primary flex items-center gap-2">
                Inicia tu proyecto de IA
                <ArrowRight className="size-4" />
              </a>
              <a href="/about" className="btn-ghost group flex items-center gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent group-hover:scale-105 transition-transform">
                  <Play className="size-3.5 fill-current translate-x-[1px]" />
                </span>
                Mira cómo funciona
              </a>
            </motion.div>

            {/* Avatars / Social Proof */}
            <motion.div 
              variants={itemVariants}
              className="mt-16 flex items-center gap-4"
            >
              <div className="flex -space-x-3">
                <div className="h-10 w-10 rounded-full p-0.5 bg-card ring-2 ring-rule">
                  <div className="h-full w-full rounded-full bg-gradient-to-br from-pink-300 to-indigo-400 flex items-center justify-center text-xs">🚀</div>
                </div>
                <div className="h-10 w-10 rounded-full p-0.5 bg-card ring-2 ring-rule">
                  <div className="h-full w-full rounded-full bg-gradient-to-br from-yellow-300 to-red-400 flex items-center justify-center text-xs">🤖</div>
                </div>
                <div className="h-10 w-10 rounded-full p-0.5 bg-card ring-2 ring-rule">
                  <div className="h-full w-full rounded-full bg-gradient-to-br from-green-300 to-blue-400 flex items-center justify-center text-xs">🎨</div>
                </div>
                <div className="h-10 w-10 rounded-full p-0.5 bg-card ring-2 ring-rule">
                  <div className="h-full w-full rounded-full bg-gradient-to-br from-purple-300 to-pink-400 flex items-center justify-center text-xs">✨</div>
                </div>
              </div>
              
              <div>
                <div className="font-display text-2xl font-bold tracking-tight text-fg">500+</div>
                <div className="text-xs text-fg-muted">Marcas transformadas con IA</div>
              </div>
            </motion.div>
          </div>

          {/* Right Column (Visual Face Showcase) */}
          <div className="lg:col-span-5 relative w-full flex justify-center items-center">
            {/* Absolute Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, type: 'spring' }}
              className="absolute -right-2 top-0 sm:-right-4 sm:top-2 z-10"
            >
              <a href="/contact" className="btn-primary text-xs shadow-card">
                Contáctanos
              </a>
            </motion.div>

            {/* Frame Wrapper */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="w-full max-w-sm aspect-[4/5] hero-frame border border-rule/50 p-3 shadow-card"
            >
              {/* Notched Portrait */}
              <div className="w-full h-full rounded-[22px] overflow-hidden relative group">
                <img 
                  src="/resources/subract.png" 
                  alt="Retrato generado por IA" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent opacity-60"></div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
