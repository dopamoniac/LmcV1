
import React, { useState, useEffect } from 'react';
import { SecurityLock } from './components/SecurityLock';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCatalogue } from './components/ProductCatalogue';
import { SizeGuide } from './components/SizeGuide';
import { CartSidebar } from './components/CartSidebar';
import { Footer } from './components/Footer';
import { AIAssistant } from './components/AIAssistant';
import { CartItem, Product } from './types';
import { ACCESS_CODE } from './constants';

const App: React.FC = () => {
  const [isLocked, setIsLocked] = useState(true);
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('lmcycle-cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('lmcycle-cart', JSON.stringify(cart));
  }, [cart]);

  const handleUnlock = (code: string) => {
    if (code.toLowerCase() === ACCESS_CODE) {
      setIsLocked(false);
      return true;
    }
    return false;
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const clearCart = () => setCart([]);

  if (isLocked) {
    return <SecurityLock onUnlock={handleUnlock} />;
  }

  return (
    <div className="relative min-h-screen bg-[#020202] overflow-x-hidden selection:bg-cyan-500/30">
      <Navbar 
        cartCount={cart.reduce((acc, i) => acc + i.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)} 
      />
      
      <main className="relative">
        {/* Advanced Cyberpunk Background Layer */}
        <div className="fixed inset-0 pointer-events-none z-0">
          {/* Base Grid */}
          <div className="absolute inset-0 opacity-[0.05]" style={{
            backgroundImage: `linear-gradient(to right, #00ffff 1px, transparent 1px), linear-gradient(to bottom, #00ffff 1px, transparent 1px)`,
            backgroundSize: '80px 80px'
          }}></div>
          
          {/* Deep Glows - Toned Down */}
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-900/5 blur-[150px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-900/5 blur-[150px] rounded-full"></div>
          
          {/* Subtle Grain / Texture */}
          <div className="absolute inset-0 opacity-[0.015]" style={{
            backgroundImage: `url('https://www.transparenttextures.com/patterns/asfalt-light.png')`
          }}></div>
        </div>

        <div className="relative z-10">
          <Hero />
          <section id="catalogue">
            <ProductCatalogue onAddToCart={addToCart} />
          </section>
          <section id="sizeGuide" className="relative overflow-hidden">
            <SizeGuide />
          </section>
        </div>
      </main>

      <Footer />

      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onClear={clearCart}
      />

      {/* AI Assistant */}
      <AIAssistant />

      {/* Floating WhatsApp Action */}
      <div className="fixed bottom-24 right-6 z-40 flex flex-col gap-4">
        <a 
          href="https://wa.me/21698297835" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-14 h-14 bg-green-600/80 rounded-full flex items-center justify-center text-white shadow-[0_0_15px_rgba(34,197,94,0.3)] hover:scale-110 transition-transform"
        >
          <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.599-3.835c1.511.895 2.994 1.342 4.604 1.343 5.403 0 9.8-4.397 9.802-9.799.001-2.618-1.02-5.08-2.871-6.932-1.851-1.852-4.312-2.873-6.93-2.873-5.404 0-9.801 4.398-9.804 9.8-.001 1.748.463 3.447 1.337 4.965l-.938 3.421 3.5-1.125zm11.234-7.032c-.307-.154-1.82-.898-2.101-1.001-.281-.102-.485-.154-.689.154-.204.307-.792.997-.971 1.202-.178.205-.357.23-.664.077-.307-.154-1.298-.478-2.472-1.526-.913-.815-1.53-1.821-1.709-2.128-.179-.307-.019-.473.135-.626.139-.138.307-.358.461-.538.154-.18.205-.307.307-.512.103-.205.051-.384-.026-.538-.077-.154-.689-1.664-.944-2.279-.249-.599-.501-.518-.689-.527-.179-.009-.384-.01-.589-.01s-.538.077-.819.384c-.281.307-1.075 1.05-1.075 2.561 0 1.511 1.101 2.97 1.254 3.175.154.205 2.167 3.307 5.248 4.641.733.318 1.305.507 1.751.648.736.234 1.407.201 1.936.123.59-.088 1.82-.743 2.076-1.46.256-.717.256-1.332.179-1.46-.077-.128-.281-.205-.589-.359z"/></svg>
        </a>
      </div>
    </div>
  );
};

export default App;
