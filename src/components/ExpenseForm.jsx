import React, { useState } from 'react';
import { Plus, Tag, CreditCard, ChevronDown } from 'lucide-react';

export default function ExpenseForm({ onAddExpense, categories, currencies }) {
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [expenseCurrency, setExpenseCurrency] = useState('USD');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onAddExpense({ desc, amount, category, expenseCurrency })) {
      setDesc('');
      setAmount('');
    }
  };

  return (
    <div className="bg-zinc-900/40 border border-white/5 rounded-[2rem] p-5 sm:p-6 lg:p-8 backdrop-blur-xl w-full">
      <h3 className="text-xl lg:text-2xl font-semibold mb-6 flex items-center gap-3">
        <Plus className="text-violet-400" size={24}/> Add New Expense
      </h3>
      <form onSubmit={handleSubmit} className="space-y-5 lg:space-y-6">
        <div className="space-y-3.5">
          <label className="text-[11px] sm:text-[12px] text-zinc-500 uppercase tracking-[0.15em] font-bold ml-1 inline-block ">Description</label>
          <div className="relative flex items-center">
            <Tag className="absolute left-4 text-zinc-500 pointer-events-none" size={20} />
            <input 
              type="text" 
              placeholder="E.g. Lunch at cafe" 
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl py-3 sm:py-3.5 pl-11 pr-4 outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/50 transition-all text-white placeholder:text-zinc-600 font-inter text-sm lg:text-base"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
          <div className="space-y-3.5">
            <label className="text-[11px] sm:text-[12px] text-zinc-500 uppercase tracking-[0.15em] font-bold ml-1 inline-block pb-1">Amount</label>
            <div className="relative flex items-center">
              <CreditCard className="absolute left-4 text-zinc-500 pointer-events-none" size={20} />
              <input 
                type="number" 
                step="0.01"
                placeholder="0.00" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl py-3 sm:py-3.5 pl-11 pr-4 outline-none focus:border-violet-500/50 transition-all text-white placeholder:text-zinc-600 font-inter text-sm lg:text-base"
              />
            </div>
          </div>
          <div className="space-y-3.5">
            <label className="text-[11px] sm:text-[12px] text-zinc-500 uppercase tracking-[0.15em] font-bold ml-1 inline-block pb-1">Currency</label>
            <div className="relative">
              <select 
                value={expenseCurrency}
                onChange={(e) => setExpenseCurrency(e.target.value)}
                className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl py-3 sm:py-3.5 px-4 appearance-none outline-none focus:border-violet-500/50 transition-all text-white font-inter cursor-pointer text-sm lg:text-base"
              >
                {currencies.map(c => <option key={c} value={c} className="bg-zinc-900">{c}</option>)}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" size={18} />
            </div>
          </div>
        </div>

        <div className="space-y-3.5">
          <label className="text-[11px] sm:text-[12px] text-zinc-500 uppercase tracking-[0.15em] font-bold ml-1 inline-block pb-1">Category</label>
          <div className="relative">
              <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-zinc-950/50 border border-zinc-800 rounded-xl py-3 sm:py-3.5 px-4 appearance-none outline-none focus:border-violet-500/50 transition-all text-white font-inter cursor-pointer text-sm lg:text-base"
            >
              {categories.map(c => <option key={c} value={c} className="bg-zinc-900">{c}</option>)}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" size={18} />
          </div>
        </div>

        <button 
          type="submit"
          className="w-full mt-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-semibold py-3.5 sm:py-4 rounded-xl transition-all shadow-lg shadow-violet-500/25 active:scale-[0.98] text-base lg:text-lg tracking-wide"
        >
          Log Expense
        </button>
      </form>
    </div>
  );
}
