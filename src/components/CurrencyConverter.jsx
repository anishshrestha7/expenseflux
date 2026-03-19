import React from 'react';
import { Settings } from 'lucide-react';

export default function CurrencyConverter({ targetCurrency, setTargetCurrency, currencies }) {
  return (
    <div className="flex items-center gap-4 bg-zinc-900/50 p-2.5 pr-5 rounded-2xl border border-white/5 backdrop-blur-md">
      <div className="p-2 sm:p-2.5 bg-violet-500/20 rounded-xl">
        <Settings className="text-violet-400" size={24} />
      </div>
      <div className="flex flex-col">
        <span className="text-[11px] sm:text-xs text-zinc-500 font-inter uppercase tracking-wider font-semibold">Base Currency</span>
        <select 
          className="bg-transparent text-white font-semibold outline-none cursor-pointer appearance-none pr-6 text-sm sm:text-base"
          value={targetCurrency}
          onChange={(e) => setTargetCurrency(e.target.value)}
        >
          {currencies.map(c => <option key={c} value={c} className="bg-zinc-900 text-white">{c}</option>)}
        </select>
      </div>
    </div>
  );
}
