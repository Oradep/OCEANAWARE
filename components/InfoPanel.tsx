import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, AlertTriangle, Wind, Info } from 'lucide-react';
import { PollutionSpot } from '../types';

interface InfoPanelProps {
  spot: PollutionSpot | null;
  onClose: () => void;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ spot, onClose }) => {
  return (
    <AnimatePresence>
      {spot && (
        <motion.div
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '120%', opacity: 0 }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          className="fixed top-0 right-0 h-full w-full md:w-[480px] z-50 flex flex-col pointer-events-none md:p-6"
        >
          <div className="pointer-events-auto w-full h-full bg-slate-900/60 backdrop-blur-xl border-l border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col text-white md:rounded-2xl overflow-hidden relative">
            
            {/*хедер*/}
            <div className="h-40 bg-gradient-to-br from-cyan-900/40 to-blue-900/20 relative p-6 flex flex-col justify-end border-b border-white/5">
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <X size={24} className="text-white/70" />
              </button>
              <h2 className="text-3xl font-playfair font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-blue-400">
                {spot.name}
              </h2>
              <div className="flex items-center gap-2 mt-2 text-sm text-cyan-200/60 uppercase tracking-widest font-semibold">
                <AlertTriangle size={14} />
                Уровень угрозы: {spot.severity}
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
              
              {/* стата*/}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                  <span className="text-xs text-white/40 uppercase tracking-wider">Площадь</span>
                  <div className="text-xl font-bold font-mono mt-1">
                    {spot.areaSqKm.toLocaleString()} <span className="text-sm text-white/50">км²</span>
                  </div>
                </div>
                <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                  <span className="text-xs text-white/40 uppercase tracking-wider">Концентрация</span>
                  <div className="text-xl font-bold font-mono mt-1 text-xs sm:text-lg truncate">
                    {spot.concentration}
                  </div>
                </div>
              </div>

              {/*описание*/}
              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                  <Info size={18} className="text-cyan-400" /> Обзор
                </h3>
                <p className="text-white/70 leading-relaxed font-light">
                  {spot.description}
                </p>
              </div>

              {/*графики состава*/}
              <div>
                <h3 className="text-lg font-semibold mb-4">Состав мусора</h3>
                <div className="space-y-3">
                  {spot.composition.map((item, idx) => (
                    <div key={idx} className="group">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-white/80">{item.type}</span>
                        <span className="font-mono text-cyan-300">{item.percentage}%</span>
                      </div>
                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${item.percentage}%` }}
                          transition={{ delay: 0.3 + (idx * 0.1), duration: 1 }}
                          className="h-full bg-gradient-to-r from-cyan-500 to-blue-600"
                        />  
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* теги*/}
              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                  <Wind size={18} className="text-cyan-400" /> Основные загрязнители
                </h3>
                <div className="flex flex-wrap gap-2">
                  {spot.mainPollutants.map((tag, idx) => (
                    <span key={idx} className="px-3 py-1 bg-cyan-900/30 border border-cyan-500/30 text-cyan-200 text-sm rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default InfoPanel;