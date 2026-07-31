import { useEffect, useState } from 'react';
import { Wallet } from 'lucide-react';
import { api } from './api';
import CategorySection from './components/CategorySection';
import ExpenseList from './components/ExpenseList';
import './app.css';

export default function App() {
  const [categories, setCategories] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const [cats, exps] = await Promise.all([api.getCategories(), api.getExpenses()]);
        setCategories(cats);
        setExpenses(exps);
      } catch (err) {
        setLoadError("Couldn't reach the server");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="app">
      <header className="app__header">
        <Wallet size={28} />
        <h1>Expense Tracker</h1>
      </header>

      {loading ? (
        <p className="empty-state">Loading…</p>
      ) : loadError ? (
        <p className="form-error">{loadError}</p>
      ) : (
        <>
          <CategorySection categories={categories} setCategories={setCategories} />
          <ExpenseList categories={categories} expenses={expenses} setExpenses={setExpenses} />
        </>
      )}
    </div>
  );
}
