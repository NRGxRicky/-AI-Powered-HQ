import React from 'react';
import { motion } from 'framer-motion';

export default function LogoRow() {
  const logos = [
    { name: 'Meta', icon: 'M' },
    { name: 'SiliconCloud', icon: '☁️' },
    { name: 'Figma', icon: 'F' },
    { name: 'PalmAI', icon: '🌴' },
    { name: 'Antigravity', icon: 'A' },
    { name: 'Pytorch3D', icon: '🔥' },
    { name: 'Arc', icon: '⌒' }
  ];

  return (
    <section className="relative py-16 w-full overflow-hidden bg-card/10 border-y border-rule/50">
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="text-center text-xs font-mono uppercase tracking-[0.28em] text-fg-muted mb-10">
          Impulsado por las herramientas en las que los equipos ya confían
        </div>
        
        {/* Animated Marquee Row */}
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 md:gap-x-16">
          {logos.map((logo, index) => (
            <motion.div 
              key={index}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 cursor-pointer filter opacity-60 hover:opacity-100 transition-opacity"
            >
              <div className="size-8 rounded-lg bg-fg/5 flex items-center justify-center font-display font-black text-sm text-fg">
                {logo.icon}
              </div>
              <span className="font-display font-semibold text-sm tracking-wider text-fg uppercase">
                {logo.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
