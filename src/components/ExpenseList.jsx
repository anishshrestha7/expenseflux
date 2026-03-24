import React from 'react';
import { Activity, Wallet, Tag, TrendingUp, AlertCircle, Trash2, ArrowUpRight, Calendar } from 'lucide-react';

export default function ExpenseList({ expenses, onDelete, targetCurrency, convertAmount, formatCurrency }) {
  return (
    <div className="bg-white/60 dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/5 rounded-[2rem] p-6 sm:p-8 lg:p-10 backdrop-blur-xl h-full flex flex-col min-h-[400px] xl:min-h-0 flex-1 w-full relative transition-all">
      <div className="flex justify-between items-center mb-8 lg:mb-10">
        <h3 className="text-2xl lg:text-[28px] font-semibold flex items-center gap-3 text-zinc-900 dark:text-zinc-100 transition-colors">
          <Activity className="text-fuchsia-600 dark:text-fuchsia-400 transition-colors" size={28}/> Recent Transactions
        </h3>
      </div>
      
      <div className="flex-1 overflow-y-auto pr-3 space-y-4 lg:space-y-5 scrollbar-thin scrollbar-thumb-zinc-300 dark:scrollbar-thumb-zinc-700 scrollbar-track-transparent">
        {expenses.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center opacity-50 py-16 md:py-32">
            <div className="w-24 h-24 lg:w-32 lg:h-32 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-6 lg:mb-8 border border-zinc-200 dark:border-zinc-700 transition-colors">
              <Wallet size={48} className="text-zinc-400 dark:text-zinc-500 lg:scale-125 transition-colors" />
            </div>
            <h4 className="text-xl lg:text-3xl font-medium text-zinc-600 dark:text-zinc-300 transition-colors">No expenses yet</h4>
            <p className="text-zinc-500 dark:text-zinc-500 text-base lg:text-xl mt-3 max-w-[280px] lg:max-w-[400px] font-inter transition-colors">Start tracking your spending by adding a new transaction on the left.</p>
          </div>
        ) : (
          expenses.map((exp) => {
            const isIncome = exp.type === 'income';
            return (
              <div key={exp.id} className="group bg-white dark:bg-zinc-950/50 hover:bg-zinc-50 dark:hover:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-800/80 hover:border-violet-500/30 dark:hover:border-violet-500/30 rounded-[1.5rem] p-5 lg:p-6 flex items-center justify-between transition-all xl:hover:scale-[1.01] shadow-sm dark:shadow-none">
                <div className="flex items-center gap-5 lg:gap-6">
                  <div className={`w-14 h-14 lg:w-20 lg:h-20 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/5 flex items-center justify-center flex-shrink-0 transition-colors ${isIncome ? 'text-emerald-500 dark:text-emerald-400' : 'text-violet-600 dark:text-violet-400'}`}>
                    {isIncome ? <ArrowUpRight size={28} /> : (
                      <>
                        {exp.category === 'Food' && <Tag size={28} />}
                        {exp.category === 'Transport' && <Activity size={28} />}
                        {exp.category === 'Entertainment' && <TrendingUp size={28} />}
                        {exp.category === 'Shopping' && <Wallet size={28} />}
                        {exp.category === 'Bills' && <AlertCircle size={28} />}
                        {exp.category === 'Marketing' && <TrendingUp size={28} />}
                        {!['Food', 'Transport', 'Entertainment', 'Shopping', 'Bills', 'Marketing'].includes(exp.category) && <Activity size={28} />}
                      </>
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg lg:text-2xl text-zinc-900 dark:text-zinc-100 transition-colors">{exp.description}</h4>
                    <div className="flex items-center flex-wrap gap-2 lg:gap-3 text-sm lg:text-base text-zinc-500 font-inter mt-2">
                      <span className="bg-zinc-100 dark:bg-zinc-900 px-3 py-1 lg:py-1.5 rounded-lg text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 transition-colors">{exp.category}</span>
                      {exp.timestamp && (
                        <span className="flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-900 px-3 py-1 lg:py-1.5 rounded-lg text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 transition-colors">
                          <Calendar size={14} />
                          {new Date(exp.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col items-end pl-4">
                  <span className={`font-bold text-xl lg:text-3xl transition-colors ${isIncome ? 'text-emerald-600 dark:text-emerald-400' : 'text-zinc-900 dark:text-white'}`}>
                      {isIncome ? '+' : '-'}{formatCurrency(convertAmount(exp.amount, exp.originalCurrency, targetCurrency), targetCurrency)}
                  </span>
                  {targetCurrency !== exp.originalCurrency && (
                      <span className="text-sm lg:text-base text-zinc-500 font-inter mt-1.5 flex items-center gap-1 transition-colors">
                        ({formatCurrency(exp.amount, exp.originalCurrency)})
                      </span>
                  )}
                
                <button 
                  onClick={() => onDelete(exp.id)}
                  className="mt-3 text-transparent group-hover:text-red-500 dark:group-hover:text-red-400 transition-colors p-2 hover:bg-red-50 dark:hover:bg-red-400/10 rounded-xl"
                  title="Delete Expense"
                >
                  <Trash2 size={22} />
                </button>
              </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
