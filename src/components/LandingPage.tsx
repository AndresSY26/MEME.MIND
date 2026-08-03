import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Wand2, ShieldCheck, Zap, Image as ImageIcon, MessageSquareQuote, Check, ArrowRight, Lock, Tv, ChevronRight, Dices, Smile } from 'lucide-react';
import { Translations, Language } from '../i18n';
import { AdBanner } from './AdBanner';
import { CreditsState } from '../utils/credits';

interface LandingPageProps {
  onStartEditing: () => void;
  onExploreTemplates: () => void;
  onOpenAiGenerator: () => void;
  onWatchAdBonus: () => void;
  credits: CreditsState;
  t: Translations;
  language: Language;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartEditing,
  onExploreTemplates,
  onOpenAiGenerator,
  onWatchAdBonus,
  credits,
  t,
}) => {
  const sampleMemes = [
    {
      title: 'Programador sin café',
      image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80',
      top: 'CUANDO EL CÓDIGO FUNCIONA',
      bottom: 'PERO NO SABES POR QUÉ',
      tag: '🔥 Viral',
    },
    {
      title: 'Reacción IA Gemini',
      image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=600&q=80',
      top: 'CUANDO LA IA ENTIENDE',
      bottom: 'TU HUMOR ABSTRACTO',
      tag: '🤖 Gemini AI',
    },
    {
      title: 'Gato Sorprendido',
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80',
      top: 'MI BROWSER LEYENDO',
      bottom: 'MI PRIVACIDAD 100% LOCAL',
      tag: '🔒 Privado',
    },
  ];

  const features = [
    {
      icon: Sparkles,
      color: 'from-indigo-500 to-purple-600',
      title: 'IA Gemini Vision Multilingüe',
      desc: 'Sube cualquier imagen y deja que la IA analice su contexto visual para generar chistes e ideas virales en Español, Inglés y Japonés.',
    },
    {
      icon: Wand2,
      color: 'from-purple-500 to-pink-600',
      title: 'Editor Visual Pro con Stickers',
      desc: 'Personaliza tipografías, colores de trazo, filtros vintage, emojis, rotación, espejado y proporción para Instagram, TikTok o X.',
    },
    {
      icon: ShieldCheck,
      color: 'from-emerald-500 to-teal-600',
      title: '100% Privado en tu Navegador',
      desc: 'Tus imágenes y memes creados no se almacenan en ningún servidor externo o base de datos. Todo permanece seguro en tu LocalStorage.',
    },
    {
      icon: Zap,
      color: 'from-amber-500 to-orange-600',
      title: '11 Créditos Diarios Gratis',
      desc: 'Renovación automática cada medianoche. Sin necesidad de registrarte ni ingresar datos de tarjeta de crédito.',
    },
  ];

  const faqs = [
    {
      q: '¿Cómo funciona la Inteligencia Artificial de MemeAI Studio?',
      a: 'Utilizamos el modelo avanzado Google Gemini Vision. Al hacer clic en "Subtítulo Mágico", la IA examina los elementos, expresiones e historia de la imagen para proponer 3 conceptos humorísticos originales con sus textos superior e inferior.',
    },
    {
      q: '¿Mis memes o imágenes personales se guardan en alguna base de datos?',
      a: 'No. Respetamos tu privacidad al 100%. Toda la generación de canvas y almacenamiento de la galería ocurre exclusivamente dentro del navegador local de tu dispositivo.',
    },
    {
      q: '¿Cómo se renuevan los créditos diarios de la IA?',
      a: 'Cada usuario recibe 11 créditos diarios gratuitos de IA que se recargan automáticamente cada 24 horas a medianoche. Si necesitas créditos extra hoy, puedes presionar "Ver Anuncio Recompensa" para sumar +2 créditos al instante.',
    },
    {
      q: '¿Puedo exportar los memes en alta calidad sin marcas de agua molestas?',
      a: '¡Sí! Puedes descargar tus memes en formato PNG de alta resolución o copiarlos directamente al portapapeles para pegarlos en WhatsApp, Discord, X o Reddit.',
    },
  ];

  return (
    <div className="space-y-16 py-6 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-6 pb-12 rounded-3xl bg-gradient-to-b from-[#1F2833]/90 via-[#0B0C10] to-[#0B0C10] border border-slate-800/80 shadow-2xl px-4 sm:px-8">
        {/* Background Decorative Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-72 h-72 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
          {/* Top Pill Announcement */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 border border-indigo-500/40 text-indigo-300 text-xs font-bold shadow-lg shadow-indigo-950/50"
          >
            <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '4s' }} />
            <span>Creador de Memes con IA Gemini Vision + 11 Créditos Diarios Gratis</span>
            <span className="bg-indigo-600 text-white text-[10px] px-2 py-0.5 rounded-full font-black uppercase">
              100% Gratis
            </span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-none"
          >
            Crea Memes <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Virales con IA</span> en Segundos
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-normal"
          >
            Sube tu propia foto o elige entre +30 plantillas populares. Deja que la IA analice la imagen y genere subtítulos cómicos automáticos. Sin registro y 100% privado en tu navegador.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onStartEditing}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-600 to-indigo-600 text-white font-black text-lg shadow-xl shadow-indigo-900/50 border border-indigo-400/40 flex items-center justify-center gap-3 cursor-pointer group"
            >
              <Wand2 className="w-5 h-5 text-indigo-200 group-hover:rotate-12 transition-transform" />
              <span>Abrir Creador Gratis</span>
              <ArrowRight className="w-5 h-5 text-indigo-200 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onExploreTemplates}
              className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-[#1F2833] hover:bg-slate-800 text-white font-extrabold text-base border border-slate-700 flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <ImageIcon className="w-5 h-5 text-purple-400" />
              <span>Ver Plantillas Virales</span>
            </motion.button>
          </motion.div>

          {/* User Credits & Privacy Stats Badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-medium border-t border-slate-800/80 max-w-2xl mx-auto"
          >
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span>
                Créditos de hoy: <strong className="text-white">{credits.remaining}/{credits.maxDaily} disponibles</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-300 font-bold">100% Privado en LocalStorage</span>
            </div>
            <div className="flex items-center gap-2">
              <Tv className="w-4 h-4 text-indigo-400" />
              <span>Con anuncios Google AdSense</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Google AdSense Monetization Placement - Banner 1 */}
      <section className="max-w-5xl mx-auto px-4">
        <AdBanner
          slot="8877665544"
          format="horizontal"
          onWatchAdBonus={onWatchAdBonus}
        />
      </section>

      {/* Feature Grid Section */}
      <section className="max-w-6xl mx-auto px-4 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-black text-white">Todo lo que necesitas para crear Memes Profesionales</h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Herramientas potentes impulsadas por inteligencia artificial combinadas con un estudio de edición visual completo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-[#1F2833] p-6 rounded-3xl border border-slate-800 flex flex-col justify-between space-y-4 hover:border-indigo-500/40 shadow-xl"
              >
                <div className="space-y-3">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${feat.color} p-0.5 shadow-lg`}>
                    <div className="w-full h-full bg-[#0B0C10] rounded-[14px] flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <h3 className="font-extrabold text-base text-white">{feat.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{feat.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Sample Showcase Gallery */}
      <section className="max-w-6xl mx-auto px-4 space-y-8">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-2xl font-black text-white flex items-center gap-2">
              <Smile className="w-6 h-6 text-indigo-400" />
              Ejemplos Generados por MemeAI
            </h2>
            <p className="text-xs text-slate-400">Diseñados en el estudio con un solo clic</p>
          </div>
          <button
            onClick={onStartEditing}
            className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer"
          >
            <span>Crear el tuyo ahora</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {sampleMemes.map((m) => (
            <div key={m.title} className="bg-[#1F2833] rounded-2xl border border-slate-800 overflow-hidden shadow-xl flex flex-col">
              <div className="aspect-square bg-[#0B0C10] relative overflow-hidden group">
                <img src={m.image} alt={m.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/40 flex flex-col justify-between p-4 text-center">
                  <span className="font-black text-white text-lg tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] uppercase">
                    {m.top}
                  </span>
                  <span className="font-black text-white text-lg tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] uppercase">
                    {m.bottom}
                  </span>
                </div>
                <span className="absolute top-2 right-2 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-[10px] font-bold text-indigo-300 border border-indigo-500/30">
                  {m.tag}
                </span>
              </div>
              <div className="p-4 flex items-center justify-between">
                <span className="font-bold text-xs text-slate-200">{m.title}</span>
                <button
                  onClick={onStartEditing}
                  className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl cursor-pointer"
                >
                  Usar
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SEO FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-black text-white">Preguntas Frecuentes (FAQ)</h2>
          <p className="text-xs text-slate-400">Todo lo que necesitas saber sobre el uso gratuito y la privacidad</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#1F2833] p-5 rounded-2xl border border-slate-800 space-y-2">
              <h3 className="font-bold text-sm text-white flex items-center gap-2">
                <Check className="w-4 h-4 text-indigo-400 shrink-0" />
                {faq.q}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed pl-6">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final Call to Action Box */}
      <section className="max-w-5xl mx-auto px-4">
        <div className="bg-gradient-to-r from-indigo-900/50 via-purple-900/50 to-indigo-900/50 border border-indigo-500/40 p-8 sm:p-12 rounded-3xl text-center space-y-6 relative overflow-hidden shadow-2xl">
          <div className="space-y-2 relative z-10">
            <h2 className="text-3xl sm:text-4xl font-black text-white">¿Listo para crear tu próximo meme viral?</h2>
            <p className="text-sm text-slate-300 max-w-xl mx-auto">
              Aprovecha tus 11 créditos diarios de IA y diseña contenido divertido en menos de un minuto.
            </p>
          </div>

          <div className="pt-2 relative z-10">
            <button
              onClick={onStartEditing}
              className="px-8 py-4 rounded-2xl bg-white text-slate-950 hover:bg-slate-100 font-black text-base shadow-xl flex items-center justify-center gap-2 mx-auto cursor-pointer transition-transform hover:scale-105"
            >
              <Wand2 className="w-5 h-5 text-indigo-600" />
              <span>Empezar Gratis Ahora</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
