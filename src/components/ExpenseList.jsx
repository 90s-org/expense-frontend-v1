import ExpenseForm from './ExpenseForm';
import ExpenseRow from './ExpenseRow';

export default function ExpenseList({ expenses, categories, setExpenses }) {
  function handleCreated(expense) {
    setExpenses((prev) =>
      [expense, ...prev].sort((a, b) => (a.expense_date < b.expense_date ? 1 : -1))
    );
  }

  function handleUpdated(expense) {
    setExpenses((prev) => prev.map((e) => (e.id === expense.id ? expense : e)));
  }

  function handleDeleted(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  return (
    <section className="section">
      <h2>Expenses</h2>

      <ExpenseForm categories={categories} onCreated={handleCreated} />

      {expenses.length === 0 ? (
        <p className="empty-state">No expenses recorded yet.</p>
      ) : (
        <table className="expense-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Notes</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => (
              <ExpenseRow
                key={expense.id}
                expense={expense}
                categories={categories}
                onUpdated={handleUpdated}
                onDeleted={handleDeleted}
              />
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
