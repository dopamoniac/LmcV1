
import React, { useState } from 'react';
import { CartItem } from '../types';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
  onClear: () => void;
}

export const CartSidebar: React.FC<CartSidebarProps> = ({ 
  isOpen, 
  onClose, 
  cart, 
  onUpdateQuantity, 
  onRemove,
  onClear 
}) => {
  const [notes, setNotes] = useState('');
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleWhatsAppOrder = () => {
    if (cart.length === 0) return;
    let message = "🚀 *NOUVELLE COMMANDE LMCYCLE*\n\n";
    cart.forEach(item => {
      message += `• ${item.name} (x${item.quantity}) - ${item.price * item.quantity} TND\n`;
    });
    message += `\n💰 *Total: ${total} TND*`;
    if (notes) message += `\n\n📝 *Notes:* ${notes}`;
    window.open(`https://wa.me/21698297835?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <div className={`fixed top-0 right-0 w-full max-w-md h-full bg-zinc-950 border-l border-zinc-800 z-[70] transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
          <h2 className="font-orbitron text-xl font-bold tracking-tighter">VOTRE PANIER</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
              <svg className="w-20 h-20 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 11-8 0m-4 8v2a2 2 0 002 2h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
              </svg>
              <p className="font-orbitron text-sm">VOTRE PANIER EST VIDE</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-4 p-4 bg-zinc-900 rounded-xl border border-zinc-800 group">
                <div className="w-20 h-20 bg-black rounded overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold truncate mb-1">{item.name}</h3>
                  <p className="text-xs text-cyan-400 font-bold mb-3">{item.price} TND</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center bg-black rounded border border-zinc-700">
                      <button onClick={() => onUpdateQuantity(item.id, -1)} className="px-2 py-1 hover:text-cyan-400">-</button>
                      <span className="px-3 py-1 text-xs font-bold">{item.quantity}</span>
                      <button onClick={() => onUpdateQuantity(item.id, 1)} className="px-2 py-1 hover:text-cyan-400">+</button>
                    </div>
                    <button onClick={() => onRemove(item.id)} className="text-xs text-red-500 font-bold hover:underline">Supprimer</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 bg-zinc-900/50 border-t border-zinc-800 space-y-6">
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Notes Additionnelles</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex: Je veux le modèle en rouge, livraison urgente..."
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-3 text-sm text-white focus:border-cyan-500 outline-none resize-none h-20"
              />
            </div>

            <div className="flex items-center justify-between font-orbitron">
              <span className="text-gray-400">TOTAL</span>
              <span className="text-2xl font-black text-cyan-400 neon-text-cyan">{total} TND</span>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleWhatsAppOrder}
                className="w-full flex items-center justify-center gap-3 py-4 bg-green-500 text-black font-orbitron font-black uppercase tracking-widest rounded transition-all hover:bg-green-400"
              >
                Commander via WhatsApp
              </button>
              <button
                onClick={onClear}
                className="w-full py-2 text-xs text-gray-500 font-bold uppercase hover:text-white transition-colors"
              >
                Vider le panier
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
