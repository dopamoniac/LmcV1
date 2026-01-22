
import React from 'react';

export const Contact: React.FC = () => {
  const contacts = [
    { label: 'WHATSAPP DIRECT', value: '+216 98 297 835', link: 'https://wa.me/21698297835', color: 'text-green-400', glow: 'shadow-[0_0_15px_rgba(34,197,94,0.2)]' },
    { label: 'LIAISON VOCALE', value: '+216 98 297 835', link: 'tel:+21698297835', color: 'text-cyan-400', glow: 'shadow-[0_0_15px_rgba(0,255,255,0.2)]' },
    { label: 'BASE OPÉRATIONNELLE', value: 'Sousse, Tunisie', link: '#', color: 'text-white', glow: '' },
  ];

  return (
    <div className="py-32 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center mb-24">
          <div className="text-[10px] font-black text-purple-500 tracking-[0.5em] mb-4 uppercase">Réseau de Communication</div>
          <h2 className="font-orbitron text-5xl md:text-6xl font-black mb-6 tracking-tight text-center">
            REJOINDRE <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-500">L'ÉLITE</span>
          </h2>
          <div className="flex gap-2">
            <div className="w-16 h-1 bg-purple-500 shadow-[0_0_10px_#bc13fe]"></div>
            <div className="w-4 h-1 bg-cyan-500"></div>
            <div className="w-2 h-1 bg-white"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {contacts.map((c, i) => (
            <a 
              key={i} 
              href={c.link}
              className={`p-10 bg-zinc-900/40 border border-white/5 rounded-3xl group hover:border-cyan-500/50 transition-all duration-500 backdrop-blur-md relative overflow-hidden text-center ${c.glow}`}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] mb-6 block">
                {c.label}
              </span>
              <span className={`text-xl font-orbitron font-black ${c.color} group-hover:scale-105 block transition-transform tracking-tight`}>
                {c.value}
              </span>
              
              <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity flex justify-center">
                <div className="w-8 h-px bg-cyan-500"></div>
              </div>
            </a>
          ))}
        </div>
        
        <div className="mt-32 text-center opacity-30">
          <div className="font-orbitron text-[10px] tracking-[1em] uppercase text-gray-500">Système de communication chiffré LMCYCLE</div>
        </div>
      </div>
    </div>
  );
};
