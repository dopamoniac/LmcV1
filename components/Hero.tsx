
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-[-1]"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(5,5,5,0.85), rgba(5,5,5,0.5), rgba(5,5,5,0.95)), url('https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=2070&auto=format&fit=crop')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.4) contrast(1.1)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/5 via-transparent to-purple-500/5 mix-blend-overlay"></div>
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(var(--neon-cyan) 0.6px, transparent 0.6px)',
          backgroundSize: '32px 32px',
        }}></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <div className="relative inline-block mb-6">
           <h1 className="glitch font-orbitron text-7xl md:text-[10rem] font-black tracking-tighter leading-none select-none text-gray-200" data-text="LMCYCLE">
            LM<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500/80 to-purple-500/80 neon-text-cyan">CYCLE</span>
          </h1>
          <div className="absolute inset-0 blur-[100px] bg-cyan-500/10 -z-10 rounded-full scale-110"></div>
        </div>
        
        <p className="text-xl md:text-3xl text-cyan-400/70 font-orbitron font-light mb-12 tracking-[0.3em] uppercase">
          L'ingénierie du <span className="font-black text-gray-300">futur</span>.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a 
            href="#catalogue" 
            className="group relative px-12 py-5 bg-cyan-600/80 text-black font-orbitron font-black uppercase tracking-widest overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,255,255,0.2)]"
          >
            <div className="absolute inset-0 bg-white translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 opacity-10"></div>
            <span className="relative z-10 flex items-center gap-3">
              Explorer
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
            </span>
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-10 hidden lg:block">
        <div className="flex items-center gap-4">
           <div className="h-px w-12 bg-cyan-500/30"></div>
           <span className="text-[10px] font-mono text-cyan-500/40 tracking-[0.5em] uppercase">Ready for deployment</span>
        </div>
      </div>
      
      <div className="absolute bottom-10 right-10 hidden lg:block">
        <span className="text-[10px] font-mono text-gray-600 tracking-widest uppercase">© 2025 LMCYCLE CORP</span>
      </div>
    </section>
  );
};
