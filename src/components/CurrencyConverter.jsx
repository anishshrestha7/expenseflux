import React from 'react';
import { Settings } from 'lucide-react';

export default function CurrencyConverter({ targetCurrency, setTargetCurrency, currencies }) {
  return (
    <div className="flex items-center gap-4 bg-white/60 dark:bg-zinc-900/50 p-2.5 pr-5 rounded-2xl border border-zinc-200 dark:border-white/5 backdrop-blur-md transition-all">
      <div className="p-2 sm:p-2.5 bg-violet-100 dark:bg-violet-500/20 rounded-xl transition-colors">
        <Settings className="text-violet-600 dark:text-violet-400" size={24} />
      </div>
      <div className="flex flex-col">
        <span className="text-[11px] sm:text-xs text-zinc-500 font-inter uppercase tracking-wider font-semibold transition-colors">Base Currency</span>
        <select 
          className="bg-transparent text-zinc-900 dark:text-white font-semibold outline-none cursor-pointer appearance-none pr-6 text-sm sm:text-base transition-colors"
          value={targetCurrency}
          onChange={(e) => setTargetCurrency(e.target.value)}
        >
          {currencies.map(c => <option key={c} value={c} className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white">{c}</option>)}
        </select>
      </div>
    </div>
  );
}
