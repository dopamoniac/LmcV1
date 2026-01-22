
import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { PRODUCTS, PRODUCT_FAMILIES } from '../constants';

interface ProductCatalogueProps {
  onAddToCart: (product: Product) => void;
}

const LazyProductImage: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setError(false);
  }, [src]);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {!loaded && !error && (
        <div className="absolute inset-0 flex items-center justify-center bg-zinc-900/50">
          <div className="relative w-full h-full animate-pulse flex flex-col items-center justify-center space-y-4">
            <div className="w-3/4 h-3/4 bg-cyan-500/10 rounded-lg border border-cyan-500/20 flex items-center justify-center">
               <div className="w-10 h-10 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          </div>
        </div>
      )}
      <img 
        src={src} 
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={`w-full h-[450px] object-contain transition-all duration-1000 ease-out transform ${loaded ? 'opacity-100 scale-100 group-hover:scale-110 drop-shadow-[0_0_25px_rgba(0,255,255,0.4)] group-hover:drop-shadow-[0_0_40px_rgba(0,255,255,0.7)]' : 'opacity-0 scale-95'}`}
      />
      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900/50 text-red-500 font-orbitron text-xs space-y-2">
          <svg className="w-12 h-12 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span>LOCAL IMAGE LINK BROKEN</span>
        </div>
      )}
    </div>
  );
};

export const ProductCatalogue: React.FC<ProductCatalogueProps> = ({ onAddToCart }) => {
  const [activeVariants, setActiveVariants] = useState<Record<string, number>>(
    PRODUCT_FAMILIES.reduce((acc, family) => ({ ...acc, [family.id]: family.defaultProductId }), {})
  );
  const [isSyncing, setIsSyncing] = useState<string | null>(null);

  const getProduct = (id: number) => PRODUCTS.find(p => p.id === id)!;

  const handleVariantChange = (familyId: string, productId: number) => {
    setIsSyncing(familyId);
    setTimeout(() => {
      setActiveVariants(prev => ({ ...prev, [familyId]: productId }));
      setIsSyncing(null);
    }, 400);
  };

  return (
    <div className="py-20 max-w-7xl mx-auto px-6 relative z-10">
      <div className="space-y-48">
        {PRODUCT_FAMILIES.map((family) => {
          const activeProduct = getProduct(activeVariants[family.id]);
          
          return (
            <div key={family.id} className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              {/* Visual Panel */}
              <div className="relative group perspective-1000">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                
                <div className={`relative bg-zinc-900/30 rounded-3xl p-8 border border-white/5 backdrop-blur-xl transition-all duration-700 ${isSyncing === family.id ? 'opacity-30 scale-95' : 'hover:border-cyan-500/40 shadow-[0_0_40px_rgba(0,0,0,0.6)]'}`}>
                  <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-cyan-500/50 rounded-tl-3xl"></div>
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-purple-500/50 rounded-br-3xl"></div>
                  
                  <div className="relative z-10 overflow-hidden rounded-2xl flex items-center justify-center min-h-[450px]">
                    <LazyProductImage 
                      src={activeProduct.image} 
                      alt={activeProduct.name}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent h-[2px] w-full animate-[scan_6s_linear_infinite] pointer-events-none"></div>
                  </div>

                  <div className="absolute top-12 right-12 flex flex-col items-end z-20">
                    <div className="font-orbitron text-4xl font-black text-white bg-black/70 px-6 py-3 rounded-xl border border-white/10 shadow-2xl backdrop-blur-md">
                      {activeProduct.price} <span className="text-cyan-400 text-sm">TND</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Data Panel */}
              <div className="flex flex-col">
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-12 h-[2px] bg-cyan-500"></span>
                  <span className="text-cyan-400 font-orbitron text-xs font-black tracking-[0.6em] uppercase">
                    {activeProduct.aura}
                  </span>
                </div>
                
                <h3 className="text-6xl font-black mb-8 tracking-tighter uppercase font-orbitron text-gray-100">{activeProduct.name}</h3>
                
                <div className="grid grid-cols-2 gap-4 mb-12">
                  <div className="p-6 bg-black/40 border border-white/5 rounded-2xl group/stat hover:border-cyan-500/40 transition-all">
                    <span className="text-[10px] text-gray-600 block mb-2 tracking-[0.3em] font-black font-orbitron">DIMENSIONS</span>
                    <span className="text-xl font-orbitron font-black text-white group-hover/stat:text-cyan-400 transition-colors uppercase">{activeProduct.specs.taille.replace('Disponible en ', '')}</span>
                  </div>
                  <div className="p-6 bg-black/40 border border-white/5 rounded-2xl group/stat hover:border-green-500/40 transition-all">
                    <span className="text-[10px] text-gray-600 block mb-2 tracking-[0.3em] font-black font-orbitron">STATUS</span>
                    <span className="text-xl font-orbitron font-black text-green-500 flex items-center gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      DEPLOYED
                    </span>
                  </div>
                </div>

                <div className="mb-14">
                  <div className="flex flex-wrap gap-4">
                    {family.productIds.map(pid => {
                      const p = getProduct(pid);
                      const isActive = activeVariants[family.id] === pid;
                      return (
                        <button
                          key={pid}
                          onClick={() => handleVariantChange(family.id, pid)}
                          className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all duration-500 group
                            ${isActive ? 'border-cyan-500 scale-110 shadow-[0_0_25px_rgba(0,255,255,0.4)]' : 'border-white/5 grayscale hover:grayscale-0 hover:border-white/20'}`}
                        >
                          <img src={p.image} alt={p.name} className="w-full h-full object-contain p-2" />
                          <div className={`absolute inset-0 bg-cyan-500/5 transition-opacity ${isActive ? 'opacity-100' : 'opacity-0'}`}></div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  onClick={() => onAddToCart(activeProduct)}
                  className="group relative flex items-center justify-center gap-5 py-7 bg-white text-black font-orbitron font-black uppercase tracking-[0.3em] rounded-3xl overflow-hidden transition-all hover:bg-cyan-400 hover:scale-[1.02] active:scale-95 shadow-xl"
                >
                  <div className="absolute inset-0 bg-black/5 translate-y-[100%] group-hover:translate-y-0 transition-transform"></div>
                  <svg className="w-7 h-7 transition-transform group-hover:rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                  </svg>
                  ACQUÉRIR L'UNITÉ
                </button>
              </div>
            </div>
          );
        })}
      </div>
      
      <style>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(1000%); }
        }
      `}</style>
    </div>
  );
};
