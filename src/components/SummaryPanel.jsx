import React from 'react';
import { DollarSign, TrendingUp } from 'lucide-react';

export default function SummaryPanel({ totalExpenses, topCategory, targetCurrency, formatCurrency }) {
  return (
    <div className="flex flex-col sm:flex-row xl:flex-col gap-6 lg:gap-8 w-full">
      {/* Total Card */}
      <div className="flex-1 bg-gradient-to-br from-violet-600/20 to-fuchsia-600/10 border border-violet-500/20 rounded-[2rem] p-8 lg:p-10 backdrop-blur-xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-48 h-48 lg:w-72 lg:h-72 bg-fuchsia-500/10 rounded-full blur-3xl group-hover:bg-fuchsia-500/20 transition-all"></div>
        <div className="flex justify-between items-start mb-6 lg:mb-10 relative z-10">
          <span className="text-violet-200/70 font-medium tracking-wider uppercase text-sm lg:text-base">Total Expense</span>
          <span className="p-3 lg:p-4 bg-white/5 rounded-2xl border border-white/10 text-violet-300">
            <DollarSign size={28} className="lg:scale-125" />
          </span>
        </div>
        <div className="relative z-10">
          <span className="text-[52px] lg:text-[72px] font-bold tracking-tight text-white drop-shadow-md leading-none">
            {formatCurrency(totalExpenses, targetCurrency)}
          </span>
        </div>
      </div>

      <div className="flex-1 bg-zinc-900/60 border border-white/5 rounded-[2rem] p-8 lg:p-10 backdrop-blur-xl flex flex-col justify-between">
        <div className="flex justify-between items-start mb-8 lg:mb-10">
          <span className="text-zinc-400 font-medium tracking-wider uppercase text-sm lg:text-base">Top Spending</span>
          <span className="p-3 lg:p-4 bg-zinc-800 rounded-2xl text-fuchsia-400">
            <TrendingUp size={24} className="lg:scale-125" />
          </span>
        </div>
        <div>
          <h3 className="text-[32px] lg:text-[44px] font-bold text-zinc-100 leading-none">{topCategory ? topCategory[0] : 'None'}</h3>
          <p className="text-zinc-500 text-lg lg:text-xl mt-3">{topCategory ? formatCurrency(topCategory[1], targetCurrency) : '$0.00'}</p>
        </div>
      </div>
    </div>
  );
}
