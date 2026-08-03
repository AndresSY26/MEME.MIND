import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Zap, Clock, Tv, CheckCircle, X, ShieldCheck } from 'lucide-react';
import { getTimeUntilResetFormatted } from '../utils/credits';

interface OutOfCreditsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onWatchAdBonus: () => void;
}

export const OutOfCreditsModal: React.FC<OutOfCreditsModalProps> = ({
  isOpen,
  onClose,
  onWatchAdBonus,
}) => {
  const [isWatching, setIsWatching] = useState(false);
  const [watchedSuccess, setWatchedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleWatchAd = () => {
    setIsWatching(true);
    setTimeout(() => {
      setIsWatching(false);
      setWatchedSuccess(true);
      onWatchAdBonus();
      setTimeout(() => {
        setWatchedSuccess(false);
        onClose();
      }, 1500);
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0C10]/85 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        className="relative w-full max-w-lg bg-[#1F2833] border border-amber-500/40 rounded-3xl shadow-2xl overflow-hidden p-6 text-center space-y-6"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-[#0B0C10] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Icon & Title */}
        <div className="space-y-3 pt-2">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-600 p-0.5 mx-auto shadow-xl shadow-amber-500/20">
            <div className="w-full h-full bg-[#0B0C10] rounded-[14px] flex items-center justify-center">
              <Zap className="w-8 h-8 text-amber-400 fill-amber-400 animate-pulse" />
            </div>
          </div>

          <h2 className="text-2xl font-black text-white">Límite Diarios de Créditos IA</h2>
          <p className="text-xs text-slate-300 leading-relaxed max-w-sm mx-auto">
            Has utilizado tus 11 usos diarios gratuitos de Inteligencia Artificial Gemini para mantener el servicio privado y rápido.
          </p>
        </div>

        {/* Timer Box */}
        <div className="bg-[#0B0C10] p-4 rounded-2xl border border-slate-800 flex items-center justify-between gap-3 text-left">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-indigo-400 shrink-0" />
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Reinicio Automático</span>
              <span className="text-sm font-extrabold text-amber-300 font-mono">
                {getTimeUntilResetFormatted()} restantes
              </span>
            </div>
          </div>
          <span className="text-[10px] bg-indigo-950 text-indigo-300 border border-indigo-500/30 px-2 py-1 rounded-lg font-bold">
            🔒 100% Privado
          </span>
        </div>

        {/* Reward Option */}
        {watchedSuccess ? (
          <div className="p-4 bg-emerald-500/20 border border-emerald-500/40 rounded-2xl text-emerald-300 text-sm font-extrabold flex items-center justify-center gap-2">
            <CheckCircle className="w-5 h-5 text-emerald-400" />
            <span>¡+2 Créditos IA otorgados!</span>
          </div>
        ) : (
          <div className="space-y-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isWatching}
              onClick={handleWatchAd}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-500 via-indigo-600 to-purple-600 hover:opacity-95 text-slate-950 font-black text-sm shadow-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {isWatching ? (
                <>
                  <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  <span>Cargando Anuncio Patrocinado (2s)...</span>
                </>
              ) : (
                <>
                  <Tv className="w-4 h-4 text-slate-950" />
                  <span>Ver Anuncio y Obtener +2 Créditos IA</span>
                </>
              )}
            </motion.button>

            <button
              onClick={onClose}
              className="w-full py-2.5 text-xs text-slate-400 hover:text-slate-200 font-bold transition-colors cursor-pointer"
            >
              Entendido, volver mañana
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};
