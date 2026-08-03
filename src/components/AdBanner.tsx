import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Tv, CheckCircle, ExternalLink, Zap } from 'lucide-react';

interface AdBannerProps {
  slot?: string;
  format?: 'horizontal' | 'rectangle' | 'banner' | 'inline';
  className?: string;
  onWatchAdBonus?: () => void;
  showRewardBtn?: boolean;
}

export const AdBanner: React.FC<AdBannerProps> = ({
  slot = '1234567890',
  format = 'horizontal',
  className = '',
  onWatchAdBonus,
  showRewardBtn = true,
}) => {
  const [isAdLoaded, setIsAdLoaded] = useState(false);
  const [isWatchingAd, setIsWatchingAd] = useState(false);
  const [adSuccessMsg, setAdSuccessMsg] = useState(false);

  useEffect(() => {
    try {
      // Attempt to push to Google AdSense if script is available
      if (typeof window !== 'undefined' && (window as any).adsbygoogle) {
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
        setIsAdLoaded(true);
      }
    } catch (e) {
      console.log('AdSense init notice:', e);
    }
  }, []);

  const handleSimulateAd = () => {
    setIsWatchingAd(true);
    setTimeout(() => {
      setIsWatchingAd(false);
      setAdSuccessMsg(true);
      if (onWatchAdBonus) {
        onWatchAdBonus();
      }
      setTimeout(() => setAdSuccessMsg(false), 3500);
    }, 2000);
  };

  return (
    <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1F2833] via-[#12171e] to-[#1F2833] border border-slate-800 p-4 shadow-lg ${className}`}>
      {/* Real Google AdSense Tag Wrapper */}
      <div className="text-center">
        <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 border-b border-slate-800/80 pb-1.5">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block animate-ping" />
            Publicidad de Google AdSense
          </span>
          <span className="text-slate-600">Patrocinado</span>
        </div>

        {/* Real AdSense Slot */}
        <ins
          className="adsbygoogle block"
          style={{ display: 'block', minHeight: format === 'horizontal' ? '90px' : '250px' }}
          data-ad-client="ca-pub-0000000000000000"
          data-ad-slot={slot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />

        {/* Interactive Monetization Showcase & Rewarded Ad Simulator */}
        <div className="mt-2 flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#0B0C10]/60 p-3 rounded-xl border border-slate-800">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-indigo-950/80 border border-indigo-500/30 flex items-center justify-center shrink-0">
              <Tv className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-white flex items-center gap-1.5">
                <span>Espacio Monetizado Google AdSense</span>
                <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.2 rounded font-mono">
                  AdSense Ready
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Los anuncios mantienen MemeAI Studio 100% gratuito para todos los usuarios.
              </p>
            </div>
          </div>

          {showRewardBtn && onWatchAdBonus && (
            <div className="shrink-0 w-full sm:w-auto">
              {adSuccessMsg ? (
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="px-3.5 py-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>+2 Créditos IA Obtenidos!</span>
                </motion.div>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  disabled={isWatchingAd}
                  onClick={handleSimulateAd}
                  className="w-full sm:w-auto px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-indigo-600 hover:from-amber-400 hover:to-indigo-500 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60 transition-all"
                >
                  {isWatchingAd ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                      <span>Viendo anuncio (2s)...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-3.5 h-3.5 text-slate-950 fill-slate-950" />
                      <span>Ver Anuncio Recompensa (+2 Créditos)</span>
                    </>
                  )}
                </motion.button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
