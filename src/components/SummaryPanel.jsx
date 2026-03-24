import React from 'react';
import { DollarSign, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function SummaryPanel({ totals, topCategory, targetCurrency, formatCurrency }) {
  return (
    <div className="flex flex-col sm:flex-row xl:flex-col gap-6 lg:gap-8 w-full">
      {/* Total Card */}
      <div className="flex-1 bg-gradient-to-br from-violet-600/20 to-fuchsia-600/10 border border-violet-500/20 rounded-[2rem] p-8 lg:p-10 backdrop-blur-xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-48 h-48 lg:w-72 lg:h-72 bg-fuchsia-500/10 rounded-full blur-3xl group-hover:bg-fuchsia-500/20 transition-all"></div>
        <div className="flex justify-between items-start mb-6 lg:mb-10 relative z-10">
          <span className="text-violet-800 dark:text-violet-200/70 font-medium tracking-wider uppercase text-sm lg:text-base transition-colors">Total Balance</span>
          <span className="p-3 lg:p-4 bg-white/50 dark:bg-white/5 rounded-2xl border border-violet-200 dark:border-white/10 text-violet-700 dark:text-violet-300 transition-colors">
            <DollarSign size={28} className="lg:scale-125" />
          </span>
        </div>
        <div className="relative z-10 w-full">
          <span className="text-[52px] lg:text-[72px] font-bold tracking-tight text-zinc-900 dark:text-white drop-shadow-sm dark:drop-shadow-md leading-none transition-colors">
            {formatCurrency(totals.balance, targetCurrency)}
          </span>
          <div className="flex items-center gap-6 mt-6 lg:mt-8">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                <ArrowUpRight size={18} />
              </div>
              <span className="text-zinc-700 dark:text-zinc-300 font-medium text-base lg:text-lg">{formatCurrency(totals.income, targetCurrency)}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-full bg-red-500/20 text-red-600 dark:text-red-400">
                <ArrowDownRight size={18} />
              </div>
              <span className="text-zinc-700 dark:text-zinc-300 font-medium text-base lg:text-lg">{formatCurrency(totals.expense, targetCurrency)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-white/5 rounded-[2rem] p-8 lg:p-10 backdrop-blur-xl flex flex-col justify-between transition-all">
        <div className="flex justify-between items-start mb-8 lg:mb-10">
          <span className="text-zinc-500 dark:text-zinc-400 font-medium tracking-wider uppercase text-sm lg:text-base transition-colors">Top Spending</span>
          <span className="p-3 lg:p-4 bg-zinc-100 dark:bg-zinc-800 rounded-2xl text-fuchsia-600 dark:text-fuchsia-400 transition-colors">
            <TrendingUp size={24} className="lg:scale-125" />
          </span>
        </div>
        <div>
          <h3 className="text-[32px] lg:text-[44px] font-bold text-zinc-900 dark:text-zinc-100 leading-none transition-colors">{topCategory ? topCategory[0] : 'None'}</h3>
          <p className="text-zinc-600 dark:text-zinc-500 text-lg lg:text-xl mt-3 transition-colors">{topCategory ? formatCurrency(topCategory[1], targetCurrency) : '$0.00'}</p>
        </div>
      </div>
    </div>
  );
}
