import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Orbit animation component
function OrbitAnimation() {
  return (
    <div className="relative w-full h-full flex items-center justify-center scale-90 sm:scale-100">
      {/* Central Node */}
      <div className="absolute z-10 rounded-full overflow-hidden shadow-lg border-2 border-white/40 size-20 bg-gradient-to-tr from-yellow-200 via-emerald-200 to-green-300 flex items-center justify-center text-3xl">
        👑
      </div>

      {/* Orbit 1 */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute rounded-full border border-black/10 dark:border-white/10 size-[140px]"
      >
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 size-8 rounded-full overflow-hidden shadow-sm border border-white/60 bg-gradient-to-br from-sky-200 to-blue-400 flex items-center justify-center text-sm">
          🚀
        </div>
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 size-8 rounded-full overflow-hidden shadow-sm border border-white/60 bg-gradient-to-br from-rose-200 to-pink-400 flex items-center justify-center text-sm">
          🤖
        </div>
      </motion.div>

      {/* Orbit 2 */}
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute rounded-full border border-black/15 dark:border-white/15 size-[220px]"
      >
        <div className="absolute top-1/2 -left-4 -translate-y-1/2 size-8 rounded-full overflow-hidden shadow-sm border border-white/60 bg-gradient-to-br from-yellow-200 to-orange-400 flex items-center justify-center text-sm">
          💡
        </div>
        <div className="absolute top-1/2 -right-4 -translate-y-1/2 size-8 rounded-full overflow-hidden shadow-sm border border-white/60 bg-gradient-to-br from-purple-200 to-indigo-400 flex items-center justify-center text-sm">
          🎨
        </div>
      </motion.div>

      {/* Orbit 3 */}
      <motion.div 
        animate={{ rotate: 180 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute rounded-full border border-black/5 dark:border-white/5 size-[290px]"
      >
        <div className="absolute top-6 left-12 size-8 rounded-full overflow-hidden shadow-sm border border-white/60 bg-gradient-to-br from-green-200 to-emerald-400 flex items-center justify-center text-sm">
          ⚡
        </div>
        <div className="absolute bottom-6 right-12 size-8 rounded-full overflow-hidden shadow-sm border border-white/60 bg-gradient-to-br from-pink-200 to-rose-400 flex items-center justify-center text-sm">
          ❤️
        </div>
      </motion.div>
    </div>
  );
}

// Notification simulator component
function NotificationsAnimation() {
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'Mensajes', time: 'ahora', title: 'Sarah Chen', body: '¡Hola! ¿Tienes tiempo para una llamada más tarde?', bg: 'bg-emerald-500', initials: 'SC' },
    { id: 2, type: 'Figma', time: '2m', title: 'Nuevo comentario', body: 'Alex comentó tu diseño.', bg: 'bg-violet-500', initials: 'Fi' },
    { id: 3, type: 'Calendario', time: '15m', title: 'Standup pronto', body: 'La reunión de sincronización semanal inicia en 15 minutos.', bg: 'bg-blue-500', initials: 'Ca' }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setNotifications(prev => {
        const next = [...prev];
        const first = next.shift();
        next.push(first);
        return next;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-full p-6 flex flex-col justify-end gap-3 overflow-hidden">
      <AnimatePresence initial={false}>
        {notifications.slice(0, 3).map((notif, index) => {
          const yPos = index === 0 ? 10 : index === 1 ? -65 : -140;
          const scale = index === 0 ? 1 : index === 1 ? 0.95 : 0.9;
          const opacity = index === 0 ? 1 : index === 1 ? 0.65 : 0.3;

          return (
            <motion.div
              key={notif.id}
              layout
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={{ 
                opacity, 
                y: yPos, 
                scale,
                zIndex: 10 - index
              }}
              exit={{ opacity: 0, y: -200, scale: 0.8 }}
              transition={{ type: 'spring', stiffness: 150, damping: 18 }}
              className="absolute left-6 right-6 flex items-center gap-3 rounded-2xl p-4 bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 shadow-lg"
            >
              <div className={`shrink-0 size-10 rounded-full flex items-center justify-center text-xs font-bold text-white tracking-wide ${notif.bg}`}>
                {notif.initials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">{notif.type}</span>
                  <span className="text-[10px] text-zinc-300 dark:text-zinc-600">{notif.time}</span>
                </div>
                <p className="text-xs font-semibold text-zinc-900 dark:text-white truncate leading-tight mt-0.5">{notif.title}</p>
                <p className="text-[11px] text-zinc-400 dark:text-zinc-500 truncate mt-0.5">{notif.body}</p>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

// Emoji floating reaction component
function EmojiAnimation() {
  const [emojis, setEmojis] = useState([]);

  useEffect(() => {
    const demoEmojis = ['😂', '🏆', '🔥', '🍔', '🎀', '⚡', '🤖', '✨'];
    const interval = setInterval(() => {
      const randomEmoji = demoEmojis[Math.floor(Math.random() * demoEmojis.length)];
      const id = Date.now() + Math.random();
      setEmojis(prev => [...prev, { id, emoji: randomEmoji, x: Math.random() * 80 + 10 }]);
      
      setTimeout(() => {
        setEmojis(prev => prev.filter(e => e.id !== id));
      }, 3000);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <AnimatePresence>
        {emojis.map(item => (
          <motion.span
            key={item.id}
            initial={{ opacity: 0, scale: 0.5, y: '100%' }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1.2, 1, 0.8], y: '20%' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 3, ease: 'easeOut' }}
            className="absolute text-3xl select-none"
            style={{ left: `${item.x}%`, bottom: '10px' }}
          >
            {item.emoji}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}

export default function BentoGrid() {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-3 auto-rows-[240px] md:auto-rows-[220px] gap-4">
      {/* Box 1: Always On */}
      <div 
        className="relative w-full h-full overflow-hidden rounded-3xl border border-rule md:col-span-1 md:row-span-1 shadow-sm"
        style={{ background: 'linear-gradient(135deg, #c0e0ff 0%, #ab9dff 60%, #88a2ff 100%)' }}
      >
        <div className="relative z-10 flex flex-col p-6 h-full justify-between">
          <div className="flex justify-between items-center w-full">
            <div className="rounded-full px-3 py-1.5 shadow-sm bg-white/70 backdrop-blur">
              <div className="flex items-center gap-2">
                <span className="relative inline-flex">
                  <span className="size-2 rounded-full bg-emerald-500"></span>
                  <span className="absolute inset-0 size-2 rounded-full bg-emerald-500 animate-ping opacity-60"></span>
                </span>
                <span className="text-[10px] font-bold text-black/70 uppercase tracking-wider">En línea</span>
              </div>
            </div>
            <span className="text-xs font-semibold text-black/40">ai-powered-hq</span>
          </div>
          
          <h3 className="text-xl leading-tight font-bold -tracking-[0.02em] md:text-2xl text-zinc-950">
            <span>Siempre activos.</span><br />
            <span className="opacity-60">Un estudio que entrega</span><br />
            <span className="opacity-60">mientras duermes.</span>
          </h3>
        </div>
      </div>

      {/* Box 2: Ideas in. Brands out. (Notifications) */}
      <div 
        className="relative w-full h-full overflow-hidden rounded-3xl border border-rule md:col-span-2 md:row-span-2 shadow-sm"
        style={{ background: 'linear-gradient(135deg, #ffb2f7 0%, #c0e0ff 60%, #ab9dff 100%)' }}
      >
        <div className="absolute inset-0 z-0">
          <NotificationsAnimation />
        </div>
        
        <div className="relative z-10 p-6 pointer-events-none">
          <h3 className="text-xl leading-tight font-bold -tracking-[0.02em] md:text-2xl lg:text-[28px] text-zinc-950">
            <span>Ideas in. Brands out.</span><br />
            <span className="opacity-60">Un solo motor creativo</span><br />
            <span className="opacity-60">convierte briefs en sistemas listos para lanzar.</span>
          </h3>
        </div>
      </div>

      {/* Box 3: Orbit Animation */}
      <div 
        className="relative w-full h-full overflow-hidden rounded-3xl border border-rule md:col-span-1 md:row-span-2 shadow-sm"
        style={{ background: 'linear-gradient(135deg, #88a2ff 0%, #ffb2f7 100%)' }}
      >
        <div className="absolute inset-0 z-0">
          <OrbitAnimation />
        </div>
        
        <div className="relative z-10 flex flex-col p-6 h-full justify-end pointer-events-none">
          <h3 className="text-xl leading-tight font-bold -tracking-[0.02em] md:text-2xl text-zinc-950">
            <span>Humanos en el centro.</span><br />
            <span className="opacity-60">IA en cada órbita.</span>
          </h3>
        </div>
      </div>

      {/* Box 4: Reactions / Emojis */}
      <div 
        className="relative w-full h-full overflow-hidden rounded-3xl border border-rule md:col-span-2 md:row-span-1 shadow-sm"
        style={{ background: 'linear-gradient(135deg, #ab9dff 0%, #c0e0ff 100%)' }}
      >
        <EmojiAnimation />
        
        <div className="relative z-10 flex flex-col p-6 h-full justify-between pointer-events-none">
          <h3 className="text-xl leading-tight font-bold -tracking-[0.02em] md:text-2xl text-zinc-950">
            <span>Marcas que reaccionan.</span><br />
            <span className="opacity-60">Identidades calibradas para impactar</span><br />
            <span className="opacity-60">en el público objetivo correcto.</span>
          </h3>
        </div>
      </div>
    </div>
  );
}
