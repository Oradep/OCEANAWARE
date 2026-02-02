import React, { useEffect, useRef, useState, useMemo, useLayoutEffect } from 'react';
import * as d3 from 'd3';
import { feature } from 'topojson-client';
import { motion } from 'framer-motion';
import { PollutionSpot } from '../types';
import { POLLUTION_SPOTS } from '../constants';

interface WorldMapProps {
  onSpotSelect: (spot: PollutionSpot) => void;
  selectedSpotId: string | null;
}

const WorldMap: React.FC<WorldMapProps> = ({ onSpotSelect, selectedSpotId }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [geographies, setGeographies] = useState<any[]>([]);

  const [loading, setLoading] = useState(true);
  const [dimensions, setDimensions] = useState({ width: 960, height: 500 });








  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const updateDimensions = () => {
      if (containerRef.current) {
        const { clientWidth, clientHeight } = containerRef.current;
        setDimensions({ width: clientWidth, height: clientHeight });
      }
    };

    updateDimensions();

    const observer = new ResizeObserver(() => {

      updateDimensions();
    });

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  const { width, height } = dimensions;








  useEffect(() => {
    fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json')
      .then(response => response.json())


      .then(data => {
        const countries = feature(data, data.objects.countries);
        setGeographies((countries as any).features);

        setLoading(false);
      })
      .catch(err => console.error("Failed to load map data", err));
  }, []);

  const projection = useMemo(() => {
    const baseScale = width / 6; 
    return d3.geoNaturalEarth1()
      .scale(baseScale) 
      .translate([width / 2, height / 2]); 


  }, [width, height]);


  const pathGenerator = useMemo(() => {
    return d3.geoPath().projection(projection);

  }, [projection]);

  const mapVariants = {
    default: { scale: 1, x: 0, y: 0 },
    zoomed: (spot: PollutionSpot) => {
      const [px, py] = projection([spot.coordinates.lng, spot.coordinates.lat]) || [width/2, height/2];
      const scale = width < 800 ? 5 : 3.5; 
      
      return {
        scale: scale,
        x: width / 2 - px * scale,
        y: height / 2 - py * scale,
        transition: { duration: 1.2, ease: "easeInOut" }
      };
    }
  };

  const selectedSpot = POLLUTION_SPOTS.find(s => s.id === selectedSpotId);









  return (
    <div ref={containerRef} className="w-full h-full flex items-center justify-center relative z-30 overflow-hidden">


      {loading && <div className="text-cyan-400 animate-pulse">Загрузка карты...</div>}

      
      {!loading && (
        <motion.svg
          ref={svgRef}
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-full drop-shadow-[0_0_15px_rgba(0,0,0,0.5)]"
          style={{ overflow: 'visible' }}
        >
          <motion.g
            variants={mapVariants}
            animate={selectedSpot ? "zoomed" : "default"}
            custom={selectedSpot}


            initial="default"
            style={{ originX: 0, originY: 0 }} 
          >
            {geographies.map((geo, i) => (
              <path

                key={i}
                d={pathGenerator(geo) || ''}
                fill="#1e293b" 
                fillOpacity={0.8}
                stroke="#334155" 
                strokeWidth={0.5}
                className="hover:fill-slate-700 transition-colors duration-500 ease-in-out"
                style={{ vectorEffect: 'non-scaling-stroke' }} 
              />
            ))}

            {POLLUTION_SPOTS.map((spot) => {
              const [x, y] = projection([spot.coordinates.lng, spot.coordinates.lat]) || [0, 0];
              const isSelected = selectedSpotId === spot.id;
              
              let strokeColor = '#eab308'; 
              if (spot.severity === 'Экстремальный') strokeColor = '#ef4444';
              else if (spot.severity === 'Критический') strokeColor = '#f97316';

              const charWidth = 7.5; 
              const padding = 24; 
              const boxWidth = spot.name.length * charWidth + padding;



              return (
                <g 
                  key={spot.id} 
                  transform={`translate(${x}, ${y})`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSpotSelect(spot);
                  }}
                  className="cursor-pointer group"
                >
                  <circle r={25} fill="transparent" className="pointer-events-auto" />

                  <motion.circle
                    r={isSelected ? 15 : 8}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={1}
                    initial={{ scale: 1, opacity: 0.8 }}
                    animate={{ scale: 4, opacity: 0 }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 2, 
                      ease: "easeOut" 
                    }}

                    style={{ vectorEffect: 'non-scaling-stroke' }} 
                  />
                  
                  <motion.circle
                    r={isSelected ? 6 : 4}
                    fill={strokeColor}
                    animate={{ 
                      r: isSelected ? 8 : 4.5,
                      filter: isSelected ? "drop-shadow(0 0 8px rgba(255,255,255,0.8))" : "none"
                    }}
                    style={{ vectorEffect: 'non-scaling-stroke' }}
                    className="transition-all duration-300"
                  />









                  {!selectedSpotId && (
                    <g className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                      <rect 
                         x={-boxWidth / 2} 
                         y="-36" 
                         width={boxWidth} 
                         height="28" 
                         rx="6" 
                         fill="rgba(0,0,0,0.85)" 
                         stroke={strokeColor}
                         strokeWidth="0.5"
                      />
                      <text
                        y={-21}
                        textAnchor="middle"
                        className="text-[11px] fill-white font-mono font-bold tracking-wider drop-shadow-md"
                        style={{ textShadow: '0px 1px 2px black', dominantBaseline: 'middle' }} 
                      >
                        {spot.name}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </motion.g>
        </motion.svg>
      )}
    </div>
  );
};

export default WorldMap;