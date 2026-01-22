
import React from 'react';

export const About: React.FC = () => {
  const values = [
    { title: 'SÉCURITÉ AVANCÉE', desc: 'Systèmes de freinage réactifs et cadres renforcés pour une protection totale.', icon: '🛡️' },
    { title: 'LIVRAISON LOCALE', desc: 'Service logistique optimisé sur Sousse et toute la Tunisie.', icon: '🚚' },
    { title: 'DESIGN FUTURISTE', desc: 'Des lignes aérodynamiques qui inspirent les futurs champions.', icon: '✨' },
    { title: 'PRÊT À ROULER', desc: 'Unités assemblées et calibrées par nos ingénieurs experts.', icon: '🔧' },
  ];

  return (
    <div className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center mb-24">
          <div className="text-[10px] font-black text-cyan-500 tracking-[0.5em] mb-4 uppercase">Manifeste LMCYCLE</div>
          <h2 className="font-orbitron text-5xl md:text-6xl font-black mb-6 tracking-tight text-center">
            NOTRE <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">VISION</span>
          </h2>
          <div className="flex gap-2">
            <div className="w-16 h-1 bg-cyan-500 shadow-[0_0_10px_#00ffff]"></div>
            <div className="w-4 h-1 bg-purple-500"></div>
            <div className="w-2 h-1 bg-white"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <div className="relative p-1 bg-gradient-to-br from-cyan-500/20 to-transparent rounded-3xl">
              <div className="bg-black/40 backdrop-blur-xl p-10 rounded-3xl border border-white/5">
                <p className="text-gray-300 text-xl font-light leading-relaxed">
                  Chez <span className="text-white font-black tracking-wider">LMCYCLE</span>, nous redéfinissons la mobilité enfantine. Le premier vélo n'est pas un jouet, c'est une <span className="text-cyan-400">interface d'exploration</span>.
                </p>
                <div className="my-8 h-px bg-gradient-to-r from-cyan-500/50 to-transparent w-full"></div>
                <p className="text-gray-400 leading-relaxed italic">
                  "Notre mission est de fusionner la sécurité absolue avec une esthétique d'avant-garde, créant des montures qui marquent l'imaginaire."
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <div key={i} className="group p-8 bg-zinc-900/40 border border-white/5 rounded-2xl hover:border-cyan-500/50 transition-all duration-500 hover:translate-y-[-4px] backdrop-blur-sm relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="text-4xl mb-6 transform group-hover:scale-110 transition-transform duration-300">{v.icon}</div>
                <h3 className="font-orbitron text-sm font-black mb-3 tracking-tighter text-white group-hover:text-cyan-400 transition-colors">{v.title}</h3>
                <p className="text-[11px] text-gray-500 leading-relaxed uppercase tracking-wide">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
