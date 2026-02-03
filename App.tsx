import React, { useState } from 'react';
import Calculator from './components/Calculator';
import { Apple, Volume2, Info, X, ShieldCheck, Heart, UserCircle } from 'lucide-react';

const InfoModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-[32px] w-full max-w-md overflow-hidden shadow-2xl transform animate-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="bg-[#3e2723] p-6 text-white flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Info className="w-6 h-6 text-yellow-400" />
            <h2 className="text-2xl font-['Patrick_Hand']">App Information</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-8 space-y-6 font-['Patrick_Hand'] text-gray-700">
          <section className="flex gap-4 items-start">
            <ShieldCheck className="w-6 h-6 text-green-600 shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-bold text-gray-900">Privacy Policy</h3>
              <p className="text-lg leading-tight opacity-80">
                FruityCalc does not collect, store, or share any personal information. All calculations are processed locally on your device.
              </p>
            </div>
          </section>

          <section className="flex gap-4 items-start">
            <Heart className="w-6 h-6 text-pink-500 shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-bold text-gray-900">Ad-Free & Kid Safe</h3>
              <p className="text-lg leading-tight opacity-80">
                This app is 100% ad-free and contains no in-app purchases. It is designed to be a safe educational environment for all ages.
              </p>
            </div>
          </section>

          <section className="flex gap-4 items-start border-t pt-6">
            <UserCircle className="w-6 h-6 text-blue-500 shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-bold text-gray-900">Developer Info</h3>
              <p className="text-lg leading-tight opacity-80">
                Version 1.0.2<br />
                Built with ❤️ for curious minds.
              </p>
            </div>
          </section>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-gray-50 flex justify-center">
          <button 
            onClick={onClose}
            className="px-8 py-2 bg-[#3e2723] text-white rounded-full text-xl font-['Patrick_Hand'] hover:scale-105 active:scale-95 transition-transform"
          >
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [isInfoOpen, setIsInfoOpen] = useState(false);

  return (
    <div className="min-h-screen app-bg flex flex-col items-center justify-center p-4 font-sans">
      <InfoModal isOpen={isInfoOpen} onClose={() => setIsInfoOpen(false)} />
      
      {/* Wooden Frame Container */}
      <div className="w-full max-w-lg bg-[#3e2723] p-3 rounded-[32px] shadow-2xl border-b-[8px] border-black/30">
        
        {/* Header Board */}
        <div className="wood-frame rounded-t-2xl p-2 mb-2 shadow-inner border-b-4 border-[#3e2723]">
          <div className="bg-[#2a2a2a] rounded-xl p-3 flex items-center justify-between border-2 border-gray-700 shadow-inner">
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setIsInfoOpen(true)}
                className="text-white/60 hover:text-yellow-400 transition-colors p-1"
                title="App Info & Privacy"
              >
                <Info className="w-7 h-7" />
              </button>
              <div className="bg-red-500 rounded-full p-1 shadow-lg border-2 border-red-700 hidden sm:block">
                <Apple className="text-white w-7 h-7 fill-current" />
              </div>
            </div>
            
            <h1 className="text-5xl text-white font-['Patrick_Hand'] drop-shadow-md select-none">
              FruityCalc
            </h1>

            <button className="text-white/80 hover:text-white transition-colors p-1">
              <Volume2 className="w-8 h-8" />
            </button>
          </div>
        </div>

        {/* Main Interface */}
        <div className="bg-gray-800/50 rounded-b-2xl p-2 pt-4">
          <Calculator />
        </div>

      </div>
      
      <footer className="mt-8 flex flex-col items-center gap-1 text-green-800 font-['Patrick_Hand'] text-xl opacity-60">
        <p>Learning is sweet! 🍎</p>
        <button 
          onClick={() => setIsInfoOpen(true)}
          className="text-sm underline hover:opacity-100 transition-opacity"
        >
          Privacy Policy
        </button>
      </footer>
    </div>
  );
};

export default App;