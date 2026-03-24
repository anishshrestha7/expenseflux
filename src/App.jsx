import React, { useState, useEffect, useMemo } from 'react';
import { Wallet, AlertCircle, Sun, Moon } from 'lucide-react';
import CurrencyConverter from './components/CurrencyConverter';
import SummaryPanel from './components/SummaryPanel';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';

const API_URL = 'https://api.exchangerate-api.com/v4/latest/USD';
const EXPENSE_CATEGORIES = ['Food', 'Travel', 'Marketing', 'Utilities', 'Other'];
const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Rent', 'Investments', 'Other'];
const CURRENCIES = ['USD', 'EUR', 'GBP', 'INR', 'NPR'];

export default function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : [];
  });

  const [targetCurrency, setTargetCurrency] = useState('USD');
  const [rates, setRates] = useState({ USD: 1 });
  const [apiError, setApiError] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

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

  const handleAddExpense = ({ desc, amount, category, expenseCurrency, type, date }) => {
    if (!desc || !amount || isNaN(amount) || Number(amount) <= 0) return false;

    // Use current time if it's today's date, otherwise use local midnight for the selected date
    const todayStr = new Date().toLocaleDateString('en-CA'); // Returns "YYYY-MM-DD" in local time
    let timestamp;

    if (!date || date === todayStr) {
      timestamp = new Date().toISOString();
    } else {
      // Create local date object to avoid UTC midnight issues
      const [year, month, day] = date.split('-').map(Number);
      timestamp = new Date(year, month - 1, day).toISOString();
    }

    const newExpense = {
      id: crypto.randomUUID(),
      description: desc,
      amount: Number(amount),
      category,
      originalCurrency: expenseCurrency,
      type: type || 'expense',
      timestamp: timestamp,
    };

    setExpenses(prev => [newExpense, ...prev]);
    return true;
  };

  const handleDelete = (id) => {
    setExpenses(prev => prev.filter(exp => exp.id !== id));
  };

  const totals = useMemo(() => {
    return expenses.reduce((acc, exp) => {
      const amt = convertAmount(exp.amount, exp.originalCurrency, targetCurrency);
      if (exp.type === 'income') {
        acc.income += amt;
      } else {
        acc.expense += amt;
      }
      acc.balance = acc.income - acc.expense;
      return acc;
    }, { income: 0, expense: 0, balance: 0 });
  }, [expenses, targetCurrency, rates]);

  const categoryBreakdown = useMemo(() => {
    const breakdown = {};
    expenses.filter(exp => exp.type !== 'income').forEach(exp => {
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
    <div className="font-outfit text-zinc-900 dark:text-zinc-100 flex flex-col items-center justify-start p-4 sm:p-6 sm:py-8 lg:p-10 w-full transition-colors duration-300">
      {/* 1600px Max Width Wrapper Container for ideal Desktop display */}
      <div className="w-full max-w-[1500px] flex flex-col gap-6 lg:gap-10">

        {/* Header */}
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 sm:pb-8 border-b border-zinc-200 dark:border-white/10 gap-6 transition-colors duration-300">
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-fuchsia-600 dark:from-violet-400 dark:to-fuchsia-400 tracking-tight flex items-center gap-3">
              <Wallet className="text-violet-600 dark:text-violet-400 transition-colors" size={38} />
              ExpenseFlux
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-2xl bg-white/50 hover:bg-zinc-100 dark:bg-zinc-900/50 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-white/5 backdrop-blur-md transition-all text-zinc-600 dark:text-zinc-400"
              title="Toggle Dark Mode"
            >
              {darkMode ? <Sun size={24} /> : <Moon size={24} />}
            </button>
            <CurrencyConverter
              targetCurrency={targetCurrency}
              setTargetCurrency={setTargetCurrency}
              currencies={CURRENCIES}
            />
          </div>
        </header>

        {apiError && (
          <div className="w-full p-5 lg:p-6 rounded-[2rem] bg-orange-500/10 border border-orange-500/20 flex flex-col sm:flex-row items-start sm:items-center gap-5 animate-pulse">
            <div className="p-3 bg-orange-500/20 text-orange-600 dark:text-orange-400 rounded-full transition-colors">
              <AlertCircle size={28} />
            </div>
            <div>
              <h4 className="font-semibold text-orange-600 dark:text-orange-300 text-lg sm:text-xl transition-colors">Live Rates Unavailable</h4>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base mt-1 font-inter transition-colors">We're unable to fetch the latest exchange rates. Displaying previous rates or base values.</p>
            </div>
          </div>
        )}

        {/* Main Grid: Adapts specifically to mobile and 1600x900 breakpoints */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-10 items-start">

          {/* Left Column (Forms & Summaries): Full width on mobile, 4/12 or 5/12 on 1600px */}
          <div className="xl:col-span-5 flex flex-col gap-6 lg:gap-10">
            <SummaryPanel
              totals={totals}
              topCategory={topCategory}
              targetCurrency={targetCurrency}
              formatCurrency={formatCurrency}
            />

            <ExpenseForm
              onAddExpense={handleAddExpense}
              expenseCategories={EXPENSE_CATEGORIES}
              incomeCategories={INCOME_CATEGORIES}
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
