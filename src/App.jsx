import React, { useState, useEffect, useMemo } from 'react';
import { Wallet, AlertCircle } from 'lucide-react';
import CurrencyConverter from './components/CurrencyConverter';
import SummaryPanel from './components/SummaryPanel';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';

const API_URL = 'https://api.exchangerate-api.com/v4/latest/USD';
const CATEGORIES = ['Food', 'Travel', 'Marketing', 'Utilities', 'Other'];
const CURRENCIES = ['USD', 'EUR', 'GBP', 'INR', 'NPR'];

export default function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : [];
  });

  const [targetCurrency, setTargetCurrency] = useState('USD');
  const [rates, setRates] = useState({ USD: 1 });
  const [apiError, setApiError] = useState(false);

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    const fetchRates = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        setRates(data.rates);
        setApiError(false);
      } catch (err) {
        console.error('Failed to fetch exchange rates:', err);
        setApiError(true);
      }
    };

    fetchRates();
  }, []);

  const convertAmount = (amt, fromCurr, toCurr) => {
    if (!rates || Object.keys(rates).length === 1) return amt;
    const amtInUsd = amt / (rates[fromCurr] || 1);
    const amtInTarget = amtInUsd * (rates[toCurr] || 1);
    return amtInTarget;
  };

  const handleAddExpense = ({ desc, amount, category, expenseCurrency }) => {
    if (!desc || !amount || isNaN(amount) || Number(amount) <= 0) return false;

    const newExpense = {
      id: crypto.randomUUID(),
      description: desc,
      amount: Number(amount),
      category,
      originalCurrency: expenseCurrency,
    };

    setExpenses(prev => [newExpense, ...prev]);
    return true;
  };

  const handleDelete = (id) => {
    setExpenses(prev => prev.filter(exp => exp.id !== id));
  };

  const totalExpenses = useMemo(() => {
    return expenses.reduce((sum, exp) => {
      return sum + convertAmount(exp.amount, exp.originalCurrency, targetCurrency);
    }, 0);
  }, [expenses, targetCurrency, rates]);

  const categoryBreakdown = useMemo(() => {
    const breakdown = {};
    expenses.forEach(exp => {
      const amt = convertAmount(exp.amount, exp.originalCurrency, targetCurrency);
      breakdown[exp.category] = (breakdown[exp.category] || 0) + amt;
    });
    return Object.entries(breakdown).sort((a, b) => b[1] - a[1]);
  }, [expenses, targetCurrency, rates]);

  const topCategory = categoryBreakdown.length > 0 ? categoryBreakdown[0] : null;

  const formatCurrency = (val, curr) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: curr }).format(val);
  };

  return (
    <div className="font-outfit min-h-screen text-zinc-100 flex flex-col items-center justify-start p-4 sm:p-6 sm:py-8 lg:p-10 w-full">
      {/* 1600px Max Width Wrapper Container for ideal Desktop display */}
      <div className="w-full max-w-[1500px] flex flex-col gap-6 lg:gap-10">

        {/* Header */}
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 sm:pb-8 border-b border-white/10 gap-6">
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400 tracking-tight flex items-center gap-3">
              <Wallet className="text-violet-400" size={38} />
              ExpenseFlux
            </h1>
          </div>

          <CurrencyConverter
            targetCurrency={targetCurrency}
            setTargetCurrency={setTargetCurrency}
            currencies={CURRENCIES}
          />
        </header>

        {apiError && (
          <div className="w-full p-5 lg:p-6 rounded-[2rem] bg-orange-500/10 border border-orange-500/20 flex flex-col sm:flex-row items-start sm:items-center gap-5 animate-pulse">
            <div className="p-3 bg-orange-500/20 text-orange-400 rounded-full">
              <AlertCircle size={28} />
            </div>
            <div>
              <h4 className="font-semibold text-orange-300 text-lg sm:text-xl">Live Rates Unavailable</h4>
              <p className="text-zinc-400 text-sm sm:text-base mt-1 font-inter">We're unable to fetch the latest exchange rates. Displaying previous rates or base values.</p>
            </div>
          </div>
        )}

        {/* Main Grid: Adapts specifically to mobile and 1600x900 breakpoints */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-10 items-start">

          {/* Left Column (Forms & Summaries): Full width on mobile, 4/12 or 5/12 on 1600px */}
          <div className="xl:col-span-5 flex flex-col gap-6 lg:gap-10">
            <SummaryPanel
              totalExpenses={totalExpenses}
              topCategory={topCategory}
              targetCurrency={targetCurrency}
              formatCurrency={formatCurrency}
            />

            <ExpenseForm
              onAddExpense={handleAddExpense}
              categories={CATEGORIES}
              currencies={CURRENCIES}
            />
          </div>

          {/* Right Column (List): Full width on mobile, 7/12 on 1600px */}
          <div className="xl:col-span-7 h-full flex flex-col">
            {/* Setting a specific height to respect 1600x900 viewport real estate */}
            <div className="flex-1 xl:h-[calc(900px-240px)] w-full">
              <ExpenseList
                expenses={expenses}
                onDelete={handleDelete}
                targetCurrency={targetCurrency}
                convertAmount={convertAmount}
                formatCurrency={formatCurrency}
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
