import React, { useMemo } from 'react';

interface DisplayProps {
  value: string;
  hasMemory?: boolean;
}

const FRUIT_MAP: Record<string, string> = {
  '🍎': 'Apple',
  '🍌': 'Banana',
  '🍊': 'Orange',
  '🍐': 'Pear',
  '🍇': 'Grapes',
  '🍓': 'Strawberry',
  '🍒': 'Cherry'
};

const FRUITS = Object.keys(FRUIT_MAP);

const Display: React.FC<DisplayProps> = ({ value, hasMemory = false }) => {
  const numericValue = parseFloat(value);
  const displayValue = isNaN(numericValue) ? 0 : numericValue;
  
  // Cap the number of fruits to prevent rendering issues
  const MAX_FRUITS = 60;
  const fruitCount = Math.min(Math.floor(Math.abs(displayValue)), MAX_FRUITS);
  const isOverflow = Math.abs(displayValue) > MAX_FRUITS;
  const isNegative = displayValue < 0;

  // Generate fruits based on the number
  const fruits = useMemo(() => {
    const items = [];
    for (let i = 0; i < fruitCount; i++) {
      // Pick a fruit deterministically based on index so they don't jitter on re-render
      const fruitIcon = FRUITS[i % FRUITS.length];
      items.push(fruitIcon);
    }
    return items;
  }, [fruitCount]);

  return (
    <div className="relative w-full mb-6">
      {/* Rainbow Border Container */}
      <div className="p-1 rounded-3xl bg-gradient-to-r from-pink-500 via-yellow-400 to-blue-400 shadow-2xl">
        {/* Chalkboard Inner */}
        <div className="bg-[#2a2a2a] chalkboard-bg rounded-[20px] p-6 min-h-[220px] flex flex-col items-center justify-between border-4 border-gray-800 relative overflow-hidden">
            
            {/* Memory Indicator */}
            {hasMemory && (
              <div className="absolute top-3 left-4 text-white/50 text-xl font-['Fredericka_the_Great'] border border-white/30 rounded-full w-8 h-8 flex items-center justify-center animate-pulse">
                M
              </div>
            )}

            {/* Main Number Display */}
            <div className="w-full text-center mb-4 z-10">
               <span 
                 className="text-8xl text-white font-['Fredericka_the_Great'] chalk-text tracking-widest"
               >
                 {value}
               </span>
            </div>

            {/* Fruits Visualization Area */}
            <div className="w-full flex-1 flex flex-wrap content-center justify-center gap-2 overflow-y-auto max-h-[120px] fruit-scroll z-10 px-2">
               {isNegative && <span className="text-3xl animate-bounce">⛔</span>}
               {fruits.map((fruit, idx) => (
                 <div 
                    key={idx} 
                    className="relative group flex items-center justify-center animate-[pop_0.3s_ease-out_backwards]"
                    style={{ animationDelay: `${idx * 0.02}s` }}
                 >
                   {/* Fruit Icon */}
                   <span className="text-3xl select-none cursor-help transform transition-transform group-hover:scale-125">
                     {fruit}
                   </span>
                   
                   {/* Tooltip */}
                   <div className="absolute bottom-full mb-2 hidden group-hover:flex flex-col items-center z-50 pointer-events-none">
                     <div className="bg-black/80 text-white text-xs py-1 px-2 rounded-lg font-['Patrick_Hand'] whitespace-nowrap border border-white/20 shadow-xl">
                        {FRUIT_MAP[fruit]}
                     </div>
                     <div className="w-2 h-2 bg-black/80 rotate-45 -mt-1 border-r border-b border-white/20"></div>
                   </div>
                 </div>
               ))}
               {isOverflow && (
                 <span className="text-xl text-white/70 font-['Patrick_Hand'] flex items-center ml-2">
                   + many more...
                 </span>
               )}
            </div>

            {/* Chalk dust effect overlay */}
            <div className="absolute inset-0 bg-white/5 pointer-events-none rounded-[16px]"></div>
        </div>
      </div>
    </div>
  );
};

export default Display;