
import React, { useState } from 'react';

export const SizeGuide: React.FC = () => {
  const [age, setAge] = useState<string>('');
  const [result, setResult] = useState<{ size: string; detail: string } | null>(null);

  const calculateSize = () => {
    if (!age) return;
    const numAge = parseInt(age);
    let size = "";
    let detail = "";

    if (numAge <= 2) { size = "12 POUCES"; detail = "Pour les tout-petits (2-4 ans)"; }
    else if (numAge === 3) { size = "14 POUCES"; detail = "Pour les jeunes enfants (3-5 ans)"; }
    else if (numAge >= 4 && numAge <= 6) { size = "16 POUCES"; detail = "La taille idéale (4-6 ans)"; }
    else if (numAge >= 7 && numAge <= 8) { size = "20 POUCES"; detail = "Pour les plus grands (5-8 ans)"; }
    else { size = "24/26 POUCES"; detail = "Pré-adolescents (9-12 ans)"; }

    setResult({ size, detail });
  };

  const chart = [
    { age: "2-4 ans", height: "85-100 cm", size: "12\"" },
    { age: "3-5 ans", height: "95-110 cm", size: "14\"" },
    { age: "4-6 ans", height: "105-120 cm", size: "16\"" },
    { age: "5-8 ans", height: "115-135 cm", size: "20\"" },
    { age: "7-10 ans", height: "130-150 cm", size: "24\"" },
  ];

  return (
    <div className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-orbitron text-4xl font-black mb-4 tracking-tight">GUIDE DES TAILLES</h2>
          <p className="text-gray-400 max-w-xl mx-auto">Choisissez la monture parfaite pour la sécurité et le confort de votre enfant.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Chart Table */}
          <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800">
            <h3 className="font-orbitron text-lg font-bold mb-6 text-cyan-400">TABLEAU DE RÉFÉRENCE</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-zinc-800">
                    <th className="py-4 text-xs font-black text-gray-500 uppercase tracking-widest">Âge</th>
                    <th className="py-4 text-xs font-black text-gray-500 uppercase tracking-widest">Taille Enfant</th>
                    <th className="py-4 text-xs font-black text-gray-500 uppercase tracking-widest">Taille Vélo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800">
                  {chart.map((row, idx) => (
                    <tr key={idx} className="hover:bg-cyan-500/5 transition-colors">
                      <td className="py-4 font-bold text-sm">{row.age}</td>
                      <td className="py-4 text-sm text-gray-300">{row.height}</td>
                      <td className="py-4 font-orbitron font-bold text-cyan-400">{row.size}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Calculator */}
          <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 flex flex-col justify-between">
            <div>
              <h3 className="font-orbitron text-lg font-bold mb-6 text-cyan-400">CALCULATEUR RAPIDE</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Âge de votre enfant</label>
                  <select 
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-lg p-4 text-white font-bold focus:border-cyan-500 outline-none"
                  >
                    <option value="">Sélectionner l'âge</option>
                    {[2,3,4,5,6,7,8,9,10,11,12].map(n => (
                      <option key={n} value={n}>{n} ans</option>
                    ))}
                  </select>
                </div>
                <button 
                  onClick={calculateSize}
                  className="w-full py-4 bg-cyan-500 text-black font-orbitron font-black uppercase tracking-widest rounded hover:bg-cyan-400 transition-all"
                >
                  Calculer
                </button>
              </div>
            </div>

            {result && (
              <div className="mt-8 p-6 bg-cyan-500/10 border border-cyan-500/30 rounded-xl animate-pulse">
                <div className="text-center">
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest mb-1 block">Taille Recommandée</span>
                  <div className="text-4xl font-orbitron font-black text-white mb-2">{result.size}</div>
                  <p className="text-sm text-gray-400">{result.detail}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
