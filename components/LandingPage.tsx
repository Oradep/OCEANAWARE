import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Droplets, Skull, Trash2 } from 'lucide-react';

interface LandingPageProps {
  onExplore: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onExplore }) => {
  const [plasticCounter, setPlasticCounter] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const ratePerSecond = 253.6; // kg
    
    const interval = setInterval(() => {
      const elapsed = (Date.now() - startTime) / 1000;
      setPlasticCounter(elapsed * ratePerSecond);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ y: 0 }}
      exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.32, 0.72, 0, 1] } }}
      className="absolute inset-0 z-50 flex flex-col items-center justify-center text-white px-4"
    >
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm -z-10" />

      
      <div className="max-w-4xl w-full flex flex-col items-center text-center space-y-12">
        




        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-playfair font-black text-transparent bg-clip-text bg-gradient-to-br from-cyan-100 via-blue-200 to-cyan-500 drop-shadow-[0_0_30px_rgba(34,211,238,0.3)]">
              24bit
            </h1>
            <p className="text-cyan-100/60 font-mono text-sm md:text-base tracking-[0.5em] uppercase mt-4">
              Мониторинг загрязнения океана
            </p>

          </motion.div>
        </div>

        {/* статы*/}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full"
        >


          {/* в реальном времени */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md flex flex-col items-center justify-center min-h-[160px]">
            <Droplets className="text-cyan-400 mb-3 opacity-80" size={28} />
            <div className="text-3xl md:text-4xl font-mono font-bold text-white mb-1 tabular-nums">
              {Math.floor(plasticCounter).toLocaleString()} <span className="text-lg text-white/50">кг</span>
            </div>
            <p className="text-xs text-cyan-200/50 uppercase tracking-widest mt-2">
              Мусора попало в океан, пока вы здесь
            </p>
          </div>

          {/* ежегодно */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md flex flex-col items-center justify-center min-h-[160px]">
            <Trash2 className="text-cyan-400 mb-3 opacity-80" size={28} />
            <div className="text-3xl md:text-4xl font-mono font-bold text-white mb-1">
              8 млн
            </div>
            <p className="text-xs text-cyan-200/50 uppercase tracking-widest mt-2">
              Тонн пластика ежегодно
            </p>
          </div>

          {/* смерти*/}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md flex flex-col items-center justify-center min-h-[160px]">
            <Skull className="text-cyan-400 mb-3 opacity-80" size={28} />
            <div className="text-3xl md:text-4xl font-mono font-bold text-white mb-1">
              100k+
            </div>
            <p className="text-xs text-cyan-200/50 uppercase tracking-widest mt-2">
              Млекопитающих погибает в год
            </p>
          </div>
        </motion.div>

        {/* кнопка далее */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          onClick={onExplore}
          className="group relative px-10 py-5 bg-gradient-to-r from-cyan-600 to-blue-700 rounded-full overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.4)] hover:shadow-[0_0_60px_rgba(6,182,212,0.6)] transition-all duration-300 transform hover:scale-105"
        >
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
          <span className="relative z-10 font-bold text-lg md:text-xl tracking-wider flex items-center gap-3">
            ИССЛЕДОВАТЬ КАРТУ <ArrowDown size={20} className="group-hover:translate-y-1 transition-transform" />
          </span>
        </motion.button>

      </div>
    </motion.div>
  );
};

export default LandingPage;