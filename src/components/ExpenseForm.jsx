import React, { useState, useEffect } from 'react';
import { Plus, Tag, CreditCard, ChevronDown, Calendar } from 'lucide-react';

export default function ExpenseForm({ onAddExpense, expenseCategories, incomeCategories, currencies }) {
  const [type, setType] = useState('expense');
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toLocaleDateString('en-CA'));
  const [category, setCategory] = useState(expenseCategories[0]);
  const [expenseCurrency, setExpenseCurrency] = useState('USD');

  useEffect(() => {
    setCategory(type === 'income' ? incomeCategories[0] : expenseCategories[0]);
  }, [type, incomeCategories, expenseCategories]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onAddExpense({ desc, amount, category, expenseCurrency, type, date })) {
      setDesc('');
      setAmount('');
      setDate(new Date().toLocaleDateString('en-CA'));
    }
  };

  const activeCategories = type === 'income' ? incomeCategories : expenseCategories;

  return (
    <div className="bg-white/60 dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/5 rounded-[2rem] p-5 sm:p-6 lg:p-8 backdrop-blur-xl w-full transition-all">
      <h3 className="text-xl lg:text-2xl font-semibold mb-6 flex items-center gap-3 text-zinc-900 dark:text-zinc-100 transition-colors">
        <Plus className="text-violet-600 dark:text-violet-400 transition-colors" size={24}/> Add New Transaction
      </h3>

      <div className="flex bg-zinc-100 dark:bg-zinc-950/50 p-1.5 rounded-xl mb-6 lg:mb-8 border border-zinc-200 dark:border-zinc-800 transition-colors shadow-sm dark:shadow-none">
        <button
          type="button"
          onClick={() => setType('expense')}
          className={`flex-1 py-2.5 sm:py-3 rounded-lg text-sm sm:text-base font-semibold transition-all ${type === 'expense' ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm' : 'text-zinc-500 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'}`}
        >
          Expense
        </button>
        <button
          type="button"
          onClick={() => setType('income')}
          className={`flex-1 py-2.5 sm:py-3 rounded-lg text-sm sm:text-base font-semibold transition-all ${type === 'income' ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm' : 'text-zinc-500 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'}`}
        >
          Income
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 lg:space-y-6">
        <div className="space-y-3.5">
          <label className="text-[11px] sm:text-[12px] text-zinc-500 uppercase tracking-[0.15em] font-bold ml-1 inline-block transition-colors">Description</label>
          <div className="relative flex items-center">
            <Tag className="absolute left-4 text-zinc-400 dark:text-zinc-500 pointer-events-none transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="E.g. Lunch at cafe" 
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="w-full bg-white dark:bg-zinc-950/50 border border-zinc-200 dark:border-zinc-800 rounded-xl py-3 sm:py-3.5 pl-11 pr-4 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50 transition-all text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 font-inter text-sm lg:text-base shadow-sm dark:shadow-none"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
          <div className="space-y-3.5">
            <label className="text-[11px] sm:text-[12px] text-zinc-500 uppercase tracking-[0.15em] font-bold ml-1 inline-block pb-1 transition-colors">Amount</label>
            <div className="relative flex items-center">
              <CreditCard className="absolute left-4 text-zinc-400 dark:text-zinc-500 pointer-events-none transition-colors" size={20} />
              <input 
                type="number" 
                step="0.01"
                placeholder="0.00" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-white dark:bg-zinc-950/50 border border-zinc-200 dark:border-zinc-800 rounded-xl py-3 sm:py-3.5 pl-11 pr-4 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50 transition-all text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 font-inter text-sm lg:text-base shadow-sm dark:shadow-none"
              />
            </div>
          </div>
          <div className="space-y-3.5">
            <label className="text-[11px] sm:text-[12px] text-zinc-500 uppercase tracking-[0.15em] font-bold ml-1 inline-block pb-1 transition-colors">Currency</label>
            <div className="relative">
              <select 
                value={expenseCurrency}
                onChange={(e) => setExpenseCurrency(e.target.value)}
                className="w-full bg-white dark:bg-zinc-950/50 border border-zinc-200 dark:border-zinc-800 rounded-xl py-3 sm:py-3.5 px-4 appearance-none outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50 transition-all text-zinc-900 dark:text-white font-inter cursor-pointer text-sm lg:text-base shadow-sm dark:shadow-none"
              >
                {currencies.map(c => <option key={c} value={c} className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white">{c}</option>)}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500 pointer-events-none transition-colors" size={18} />
            </div>
          </div>
        </div>

        <div className="space-y-3.5">
          <label className="text-[11px] sm:text-[12px] text-zinc-500 uppercase tracking-[0.15em] font-bold ml-1 inline-block pb-1 transition-colors">Category</label>
          <div className="relative">
              <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-white dark:bg-zinc-950/50 border border-zinc-200 dark:border-zinc-800 rounded-xl py-3 sm:py-3.5 px-4 appearance-none outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50 transition-all text-zinc-900 dark:text-white font-inter cursor-pointer text-sm lg:text-base shadow-sm dark:shadow-none"
            >
              {activeCategories.map(c => <option key={c} value={c} className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white">{c}</option>)}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 dark:text-zinc-500 pointer-events-none transition-colors" size={18} />
          </div>
        </div>

        <div className="space-y-3.5">
          <label className="text-[11px] sm:text-[12px] text-zinc-500 uppercase tracking-[0.15em] font-bold ml-1 inline-block pb-1 transition-colors">Date</label>
          <div className="relative flex items-center">
            <Calendar className="absolute left-4 text-zinc-400 dark:text-zinc-500 pointer-events-none transition-colors" size={20} />
            <input 
              type="date" 
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-white dark:bg-zinc-950/50 border border-zinc-200 dark:border-zinc-800 rounded-xl py-3 sm:py-3.5 pl-11 pr-4 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500/50 transition-all text-zinc-900 dark:text-white font-inter text-sm lg:text-base shadow-sm dark:shadow-none"
            />
          </div>
        </div>

        <button 
          type="submit"
          className="w-full mt-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-semibold py-3.5 sm:py-4 rounded-xl transition-all shadow-lg shadow-violet-500/25 active:scale-[0.98] text-base lg:text-lg tracking-wide"
        >
          Add {type === 'income' ? 'Income' : 'Expense'}
        </button>
      </form>
    </div>
  );
}
