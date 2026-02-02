import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PollutionSpot } from './types';
import OceanBackground from './components/OceanBackground';
import WorldMap from './components/WorldMap';
import InfoPanel from './components/InfoPanel';
import LandingPage from './components/LandingPage';
import { Info } from 'lucide-react';

function App() {
  const [selectedSpot, setSelectedSpot] = useState<PollutionSpot | null>(null);
  const [showAbout, setShowAbout] = useState(false);
  const [isLandingVisible, setIsLandingVisible] = useState(true);

  const handleSpotSelect = (spot: PollutionSpot) => {
    setSelectedSpot(spot);
  };

  const handleClosePanel = () => {
    setSelectedSpot(null);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden text-white selection:bg-cyan-500 selection:text-black">
      <OceanBackground />

      <AnimatePresence>
        {isLandingVisible && (
          <LandingPage onExplore={() => setIsLandingVisible(false)} />
        )}
      </AnimatePresence>







      
      {!isLandingVisible && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="w-full h-full relative"
        >
          {/*хедер*/}
          <header className="absolute top-0 left-0 w-full z-40 p-6 flex justify-between items-start pointer-events-none">
            <div className="pointer-events-auto">
              <h1 className="text-4xl md:text-6xl font-playfair font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-100 to-blue-500 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                24bit
              </h1>
              <p className="text-cyan-200/60 font-mono text-xs md:text-sm mt-1 tracking-[0.3em] uppercase">
                Мониторинг океана
              </p>
            </div>
            
            <div className="flex gap-4 pointer-events-auto">
              <button 
                onClick={() => setShowAbout(!showAbout)}
                className="p-3 bg-white/5 backdrop-blur-md rounded-full border border-white/10 hover:bg-white/10 transition-all group"
              >
                <Info size={20} className="text-cyan-200 group-hover:text-white" />
              </button>
            </div>
          </header>





          <main 
            className="relative w-full h-full flex items-center justify-center p-4 md:p-10"
            onClick={() => {


              if (selectedSpot) handleClosePanel();
            }}
          >
            <WorldMap 
              onSpotSelect={handleSpotSelect} 
              selectedSpotId={selectedSpot?.id || null} 
            />
          </main>





          <footer className="absolute bottom-8 left-8 z-40 pointer-events-none hidden md:block">
            <div className="flex flex-col gap-2">
               <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_#ef4444]"></span>
                  <span className="text-xs text-white/50 font-mono">ЭКСТРЕМАЛЬНАЯ КОНЦЕНТРАЦИЯ</span>
               </div>
               <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-orange-500 shadow-[0_0_10px_#f97316]"></span>
                  <span className="text-xs text-white/50 font-mono">КРИТИЧЕСКАЯ МАССА</span>
               </div>


               <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-yellow-500 shadow-[0_0_10px_#eab308]"></span>
                  <span className="text-xs text-white/50 font-mono">ВЫСОКАЯ ПЛОТНОСТЬ</span>
               </div>
            </div>
          </footer>









          <InfoPanel spot={selectedSpot} onClose={handleClosePanel} />


          {showAbout && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setShowAbout(false)}>
              <div className="bg-slate-900 border border-cyan-500/30 rounded-2xl p-8 max-w-md shadow-2xl relative" onClick={e => e.stopPropagation()}>
                <h2 className="text-2xl font-playfair mb-4 text-cyan-100">О проекте</h2>
                <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                  Автор проекта - Губарев Дмитрий, учащийся 10 "А" класса ОГБОУ "СОШ №3 с УИОП г. Строитель"
                </p>
                <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                  Сайт создан для конкурса медиатворчества и программирования среди учащихся «24 bit» в категории веб-разработка
                </p>
                <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                  Цель визуализации — показать масштаб загрязнения мирового океана пластиком, используя современные веб-технологии и эстетику "глубокого погружения"
                </p>
                <button 
                  onClick={() => setShowAbout(false)}
                  className="w-full py-3 bg-cyan-900/50 hover:bg-cyan-800/50 border border-cyan-500/30 text-cyan-200 rounded-lg transition-colors"
                >
                  Закрыть
                </button>


              </div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}

export default App;