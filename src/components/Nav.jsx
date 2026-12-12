import React, { useState, useEffect } from 'react';
import { ChevronDown, Moon, Sun, ArrowRight, Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const servicesMenu = {
  id: 'services',
  columns: [
    {
      heading: 'Disciplinas',
      items: [
        { label: 'Identidad de marca', description: 'Logotipo, sistema, voz', href: '/services#identity' },
        { label: 'Visuales de IA', description: 'Dirección de arte a escala', href: '/services#visuals' },
        { label: 'Web y producto', description: 'Sitios e interfaces de usuario', href: '/services#web' }
      ]
    },
    {
      heading: 'Programas',
      items: [
        { label: 'Campañas de lanzamiento', description: 'Narrativa para el mercado', href: '/services#campaigns' },
        { label: 'Motion y cine', description: 'IA + acción real', href: '/services#motion' },
        { label: 'Herramientas de IA', description: 'Modelos entrenados de marca', href: '/services#tools' }
      ]
    },
    {
      heading: 'Comienza aquí',
      accent: true,
      items: [
        { label: 'Precios', description: 'Sprints de tarifa plana', href: '/pricing' },
        { label: 'Reservar llamada', description: 'Definición en 30 min', href: '/contact' }
      ]
    }
  ]
};

const workMenu = {
  id: 'work',
  columns: [
    {
      heading: 'Proyectos',
      items: [
        { label: 'Todos los proyectos', description: 'El índice completo', href: '/work' },
        { label: 'Estudios de caso', description: 'Análisis profundos', href: '/work' }
      ]
    },
    {
      heading: 'Lecturas',
      items: [
        { label: 'Blog', description: 'Notas del estudio', href: '/blog' },
        { label: 'Preguntas frecuentes', description: 'Preguntas comunes', href: '/#faq' }
      ]
    }
  ]
};

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState('light');
  const [activeMenu, setActiveMenu] = useState(null); // 'services' | 'work' | null
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    const localTheme = localStorage.getItem('theme') || 'light';
    setTheme(localTheme);
    if (localTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleMenuHover = (menu) => {
    setActiveMenu(menu);
  };

  const handleMouseLeave = () => {
    setActiveMenu(null);
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-5">
      <div 
        onMouseLeave={handleMouseLeave}
        className={`relative mx-auto w-full max-w-6xl transition-all duration-300 border shadow-soft-lift bg-card/80 backdrop-blur-xl ${
          scrolled 
            ? 'h-16 rounded-2xl border-rule' 
            : 'h-20 rounded-[24px] border-rule/50'
        }`}
      >
        <div className="flex h-full w-full items-center justify-between gap-6 px-6">
          {/* Logo */}
          <div className="flex min-w-0 items-center">
            <a href="/" className="flex items-center gap-2 select-none" aria-label="AI-powered-hq">
              <div className="size-8 rounded-full bg-accent flex items-center justify-center text-white font-bold text-lg shadow-sm">
                A
              </div>
              <span className="font-display font-bold text-lg tracking-tight hidden sm:block">
                ai-powered-hq
              </span>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden flex-1 items-center justify-center gap-1 md:flex" aria-label="Navegación principal">
            {/* Services Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => handleMenuHover('services')}
            >
              <button 
                type="button" 
                className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  activeMenu === 'services' ? 'text-accent' : 'text-fg-muted hover:text-fg'
                }`}
              >
                Servicios
                <ChevronDown className={`size-3.5 transition-transform duration-200 ${activeMenu === 'services' ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {/* Work Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => handleMenuHover('work')}
            >
              <button 
                type="button" 
                className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  activeMenu === 'work' ? 'text-accent' : 'text-fg-muted hover:text-fg'
                }`}
              >
                Portafolio
                <ChevronDown className={`size-3.5 transition-transform duration-200 ${activeMenu === 'work' ? 'rotate-180' : ''}`} />
              </button>
            </div>

            <div className="relative">
              <a href="/about" className="flex items-center rounded-full px-4 py-2 text-sm font-medium text-fg-muted hover:text-fg transition-colors">
                Nosotros
              </a>
            </div>

            <div className="relative">
              <a href="/pricing" className="flex items-center rounded-full px-4 py-2 text-sm font-medium text-fg-muted hover:text-fg transition-colors">
                Precios
              </a>
            </div>
          </nav>

          {/* Desktop CTA & Theme Toggle */}
          <div className="ml-auto hidden shrink-0 items-center gap-4 md:flex">
            <button 
              type="button" 
              onClick={toggleTheme} 
              aria-label="Alternar tema" 
              className="inline-flex items-center justify-center rounded-full text-fg-muted hover:text-fg hover:bg-fg/5 transition-colors h-10 w-10 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="size-5" /> : <Moon className="size-5" />}
            </button>
            <a href="/contact" className="btn-primary text-sm flex items-center gap-2">
              Iniciar proyecto
              <ArrowRight className="size-4" />
            </a>
          </div>

          {/* Mobile Navigation Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <button 
              type="button" 
              onClick={toggleTheme} 
              aria-label="Alternar tema" 
              className="inline-flex items-center justify-center rounded-full text-fg-muted hover:text-fg hover:bg-fg/5 transition-colors h-10 w-10 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="size-5" /> : <Moon className="size-5" />}
            </button>
            <button 
              type="button" 
              onClick={() => setMobileOpen(!mobileOpen)}
              className="inline-flex size-10 items-center justify-center rounded-xl border border-rule bg-card/50 text-fg transition-colors hover:bg-card cursor-pointer" 
              aria-label="Menú móvil"
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mega Menus Dropdowns */}
        <AnimatePresence>
          {activeMenu && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 right-0 top-full mt-2 w-full bg-card border border-rule shadow-card rounded-2xl overflow-hidden p-8 z-50 grid grid-cols-3 gap-8"
              onMouseEnter={() => handleMenuHover(activeMenu)}
            >
              {(activeMenu === 'services' ? servicesMenu : workMenu).columns.map((col, index) => (
                <div key={index} className={`flex flex-col gap-4 ${col.accent ? 'bg-accent/5 p-4 rounded-xl border border-accent/10' : ''}`}>
                  <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-accent font-bold">
                    {col.heading}
                  </h4>
                  <ul className="flex flex-col gap-3">
                    {col.items.map((item, itemIdx) => (
                      <li key={itemIdx}>
                        <a 
                          href={item.href} 
                          onClick={() => setActiveMenu(null)}
                          className="group flex flex-col gap-0.5 hover:text-accent transition-colors"
                        >
                          <span className="text-sm font-semibold text-fg group-hover:text-accent flex items-center gap-1">
                            {item.label}
                            {col.accent && <Sparkles className="size-3 text-accent" />}
                          </span>
                          <span className="text-xs text-fg-muted font-normal">
                            {item.description}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-full left-0 right-0 mt-2 bg-card border border-rule shadow-card rounded-2xl overflow-hidden z-50 p-6 flex flex-col gap-6 md:hidden"
            >
              <nav className="flex flex-col gap-5">
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-accent font-bold mb-3">Servicios</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {servicesMenu.columns.flatMap(c => c.items).map((item, idx) => (
                      <a key={idx} href={item.href} onClick={() => setMobileOpen(false)} className="flex flex-col gap-0.5">
                        <span className="text-sm font-medium text-fg">{item.label}</span>
                        <span className="text-[10px] text-fg-muted">{item.description}</span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="border-t border-rule pt-4">
                  <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-accent font-bold mb-3">Portafolio</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {workMenu.columns.flatMap(c => c.items).map((item, idx) => (
                      <a key={idx} href={item.href} onClick={() => setMobileOpen(false)} className="flex flex-col gap-0.5">
                        <span className="text-sm font-medium text-fg">{item.label}</span>
                        <span className="text-[10px] text-fg-muted">{item.description}</span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="border-t border-rule pt-4 flex gap-4">
                  <a href="/about" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-fg flex-1 text-center py-2 bg-fg/5 rounded-lg hover:bg-fg/10">
                    Nosotros
                  </a>
                  <a href="/pricing" onClick={() => setMobileOpen(false)} className="text-sm font-medium text-fg flex-1 text-center py-2 bg-fg/5 rounded-lg hover:bg-fg/10">
                    Precios
                  </a>
                </div>

                <div className="border-t border-rule pt-4">
                  <a href="/contact" onClick={() => setMobileOpen(false)} className="btn-primary w-full justify-center">
                    Iniciar proyecto
                    <ArrowRight className="size-4" />
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
