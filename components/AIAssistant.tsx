
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import { PRODUCTS } from '../constants';

export const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai' | 'error'; text: string }[]>([
    { role: 'ai', text: 'SYSTÈME D\'ASSISTANCE LMCYCLE INITIALISÉ. Quel est l\'âge et la taille de l\'explorateur pour qui nous cherchons une monture ?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    try {
      if (!process.env.API_KEY) {
        throw new Error('AUTH_FAILURE');
      }

      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `
        Tu es l'IA de conseil de LMCYCLE, une marque de vélos futuristes pour enfants.
        Ton style de langage est technique, cyberpunk, enthousiaste et expert.
        Voici notre catalogue actuel: ${JSON.stringify(PRODUCTS)}.
        
        Instructions:
        1. Analyse le message de l'utilisateur (âge, taille, préférences).
        2. Recommande 1 ou 2 modèles spécifiques de notre catalogue.
        3. Explique pourquoi (ex: "Idéal pour l'initiation à 4 ans").
        4. Garde une réponse courte (max 3-4 phrases).
        5. Termine par une phrase stylée type "Prêt pour le déploiement".
        
        Message de l'utilisateur: "${userMsg}"
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      const aiText = response.text;
      if (!aiText) {
        throw new Error('EMPTY_RESPONSE');
      }

      setMessages(prev => [...prev, { role: 'ai', text: aiText }]);
    } catch (error: any) {
      console.error('AI Assistant Error:', error);
      
      let errorMessage = "ERREUR SYSTÈME: Signal corrompu.";
      
      if (error.message === 'AUTH_FAILURE' || error.message?.includes('API key')) {
        errorMessage = "ERREUR AUTHENTIFICATION: Clé d'accès invalide ou manquante.";
      } else if (error.message?.includes('fetch') || !navigator.onLine) {
        errorMessage = "ERREUR RÉSEAU: Liaison satellite interrompue. Vérifiez votre connexion.";
      } else if (error.message?.includes('safety') || error.message?.includes('blocked')) {
        errorMessage = "ERREUR PROTOCOLE: Contenu restreint par les filtres de sécurité.";
      } else if (error.message?.includes('quota') || error.message?.includes('429')) {
        errorMessage = "ERREUR FLUX: Limite de requêtes atteinte. Réessayez dans un instant.";
      }

      setMessages(prev => [...prev, { role: 'error', text: errorMessage }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className={`fixed bottom-6 right-6 z-[100] transition-all duration-500 ${isOpen ? 'w-80 md:w-96' : 'w-14 h-14'}`}>
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-cyan-500 rounded-full flex items-center justify-center text-black shadow-[0_0_20px_rgba(0,255,255,0.6)] hover:scale-110 transition-transform animate-pulse"
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        </button>
      ) : (
        <div className="flex flex-col h-[500px] bg-black/95 backdrop-blur-xl border border-cyan-500/50 rounded-2xl shadow-[0_0_50px_rgba(0,255,255,0.2)] overflow-hidden">
          <div className="p-4 bg-cyan-500/10 border-b border-cyan-500/30 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
              <span className="font-orbitron text-xs font-black tracking-widest text-cyan-400">LMCYCLE CORE AI</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-500 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-lg text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-cyan-500/20 text-cyan-100 border border-cyan-500/30' 
                    : msg.role === 'error'
                    ? 'bg-red-500/10 text-red-400 border border-red-500/30 font-mono italic'
                    : 'bg-zinc-900 text-gray-300 border border-zinc-800'
                }`}>
                  {msg.role === 'error' && <span className="mr-2">⚠️</span>}
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-zinc-900 p-3 rounded-lg border border-zinc-800 flex gap-1">
                  <div className="w-1 h-1 bg-cyan-500 rounded-full animate-bounce" />
                  <div className="w-1 h-1 bg-cyan-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1 h-1 bg-cyan-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-zinc-800">
            <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ex: Enfant 5 ans, 110cm..."
                className="flex-1 bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:border-cyan-500 outline-none placeholder:text-gray-600"
              />
              <button 
                type="submit"
                disabled={isTyping}
                className="p-2 bg-cyan-500 text-black rounded-lg hover:bg-white transition-colors disabled:opacity-50"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
