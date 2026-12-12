import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Check, Sparkles } from 'lucide-react';

export default function ContactForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    services: [],
    budget: '',
    brandName: '',
    description: '',
    name: '',
    email: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (service) => {
    setFormData(prev => {
      const services = prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service];
      return { ...prev, services };
    });
  };

  const handleTextChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Brief data submitted:', formData);
    setSubmitted(true);
  };

  const stepsInfo = [
    { title: 'Disciplinas', desc: 'Sprints que necesitas' },
    { title: 'Presupuesto', desc: 'Rango de inversión' },
    { title: 'El Brief', desc: 'Detalles del proyecto' },
    { title: 'Contacto', desc: 'Cómo te contactamos' }
  ];

  return (
    <div className="w-full max-w-xl mx-auto bg-card border border-rule p-8 rounded-[32px] shadow-card relative">
      
      {/* Step Indicators */}
      {!submitted && (
        <div className="flex justify-between items-center gap-1.5 mb-8">
          {stepsInfo.map((s, idx) => (
            <div key={idx} className="flex-1 flex flex-col gap-1.5">
              <div className={`h-1.5 rounded-full transition-all duration-300 ${
                step > idx ? 'bg-accent' : 'bg-rule'
              }`}></div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-fg-muted hidden sm:block">
                {s.title}
              </span>
            </div>
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12 flex flex-col items-center gap-4"
          >
            <div className="size-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
              <Check className="size-8" />
            </div>
            <h3 className="text-2xl font-bold text-fg">¡Brief Enviado!</h3>
            <p className="text-sm text-fg-muted max-w-xs leading-relaxed">
              ¡Gracias! Recibimos los parámetros de tu sprint. Un director creativo te enviará una propuesta en menos de 24 horas.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            
            {/* STEP 1: SERVICES SELECT */}
            {step === 1 && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col gap-4"
              >
                <div>
                  <h3 className="text-xl font-bold text-fg">¿Qué servicios vamos a cotizar?</h3>
                  <p className="text-xs text-fg-muted mt-1">Selecciona todos los componentes que apliquen.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                  {['Sprint de identidad', 'Paquete de lanzamiento', 'UI de web y producto', 'Herramientas de IA', 'Video y animación', 'Retenedor continuo'].map((svc) => (
                    <button
                      key={svc}
                      type="button"
                      onClick={() => toggleService(svc)}
                      className={`flex items-center justify-between border rounded-2xl p-4 text-xs font-semibold text-left transition-all cursor-pointer ${
                        formData.services.includes(svc)
                          ? 'border-accent bg-accent/5 text-accent'
                          : 'border-rule bg-card hover:border-fg-muted/40 text-fg'
                      }`}
                    >
                      {svc}
                      {formData.services.includes(svc) && <Check className="size-3.5" />}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 2: BUDGET SELECT */}
            {step === 2 && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col gap-4"
              >
                <div>
                  <h3 className="text-xl font-bold text-fg">Selecciona el rango de presupuesto</h3>
                  <p className="text-xs text-fg-muted mt-1 font-medium">Esto nos ayuda a definir el alcance de los entregables y el equipo.</p>
                </div>

                <div className="flex flex-col gap-2.5 mt-2">
                  {['$10k - $30k (Solo identidad)', '$30k - $60k (Rebranding estándar)', '$60k - $100k (Lanzamiento completo)', '$100k+ (Alianzas corporativas)'].map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, budget: b }))}
                      className={`w-full text-left border rounded-2xl p-4 text-xs font-semibold transition-all cursor-pointer ${
                        formData.budget === b
                          ? 'border-accent bg-accent/5 text-accent'
                          : 'border-rule bg-card hover:border-fg-muted/40 text-fg'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 3: THE BRIEF TEXT */}
            {step === 3 && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col gap-4"
              >
                <div>
                  <h3 className="text-xl font-bold text-fg">Cuéntanos sobre el proyecto</h3>
                  <p className="text-xs text-fg-muted mt-1">Ingresa el nombre de tu marca y los plazos aproximados.</p>
                </div>

                <div className="flex flex-col gap-3 mt-2">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-fg-muted">Nombre de la Marca</label>
                    <input 
                      type="text" 
                      name="brandName" 
                      value={formData.brandName} 
                      onChange={handleTextChange}
                      placeholder="Ej. Acme S.A." 
                      required
                      className="px-4 py-3 rounded-xl border border-rule bg-card text-sm text-fg focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-fg-muted">Descripción Breve y Plazos</label>
                    <textarea 
                      name="description" 
                      value={formData.description} 
                      onChange={handleTextChange}
                      placeholder="Describe los objetivos de lanzamiento, características del producto o pautas de campaña..." 
                      rows="4"
                      required
                      className="px-4 py-3 rounded-xl border border-rule bg-card text-sm text-fg focus:outline-none focus:border-accent resize-none"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 4: CONTACT INFO */}
            {step === 4 && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="flex flex-col gap-4"
              >
                <div>
                  <h3 className="text-xl font-bold text-fg">¿Cómo te contactamos?</h3>
                  <p className="text-xs text-fg-muted mt-1 font-medium">¿A dónde enviamos tu propuesta detallada?</p>
                </div>

                <div className="flex flex-col gap-3 mt-2">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-fg-muted">Tu Nombre</label>
                    <input 
                      type="text" 
                      name="name" 
                      value={formData.name} 
                      onChange={handleTextChange}
                      placeholder="Ej. Sarah Jenkins" 
                      required
                      className="px-4 py-3 rounded-xl border border-rule bg-card text-sm text-fg focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono font-bold uppercase tracking-wider text-fg-muted">Correo Electrónico</label>
                    <input 
                      type="email" 
                      name="email" 
                      value={formData.email} 
                      onChange={handleTextChange}
                      placeholder="Ej. sarah@acme.com" 
                      required
                      className="px-4 py-3 rounded-xl border border-rule bg-card text-sm text-fg focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* ACTION BUTTONS */}
            <div className="flex justify-between items-center gap-4 mt-6 pt-4 border-t border-rule">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={prevStep}
                  className="btn-ghost !px-4 !py-2.5 text-xs flex items-center gap-1.5"
                >
                  <ArrowLeft className="size-4" />
                  Atrás
                </button>
              ) : (
                <div />
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={
                    (step === 1 && formData.services.length === 0) ||
                    (step === 2 && !formData.budget) ||
                    (step === 3 && (!formData.brandName || !formData.description))
                  }
                  className="btn-primary !px-5 !py-2.5 text-xs flex items-center gap-1.5 disabled:opacity-50 disabled:pointer-events-none"
                >
                  Continuar
                  <ArrowRight className="size-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="btn-primary !px-6 !py-2.5 text-xs flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-700"
                >
                  Enviar Brief
                  <Sparkles className="size-4 text-white" />
                </button>
              )}
            </div>

          </form>
        )}
      </AnimatePresence>
    </div>
  );
}
