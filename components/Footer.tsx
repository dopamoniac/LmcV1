
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-black border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="font-orbitron text-2xl font-black tracking-tighter text-white">
          LMCYCLE
        </div>
        
        <div className="text-xs text-gray-500 uppercase tracking-widest font-bold">
          © 2025 LMCYCLE. DESIGNED FOR THE FUTURE.
        </div>

        <div className="flex gap-6">
          <a href="#" className="text-gray-400 hover:text-white transition-colors">Facebook</a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
        </div>
      </div>
    </footer>
  );
};
