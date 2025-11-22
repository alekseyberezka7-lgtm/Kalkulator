import React, { useState } from 'react';
import './App.css';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');

  const addExpense = (e) => {
    e.preventDefault();
    
    if (title.trim() && amount.trim()) {
      const newExpense = {
        id: Date.now(),
        title: title.trim(),
        amount: parseFloat(amount)
      };
      
      setExpenses([...expenses, newExpense]);
      setTitle('');
      setAmount('');
    }
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(expense => expense.id !== id));
  };

  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="App">
      <header className="App-header">
        <h1>₽ Калькулятор расходов</h1>
        <p>Следите за своими тратами</p>
      </header>

      <main className="main-content">
        <section className="add-expense">
          <h2>Добавить расход</h2>
          <form onSubmit={addExpense}>
            <div className="input-group">
              <input
                type="text"
                placeholder="На что потратили?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              <input
                type="number"
                placeholder="Сумма (руб)"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="0"
                step="0.01"
                required
              />
            </div>
            <button type="submit">Добавить</button>
          </form>
        </section>
        
        <section className="total-section">
          <h2>Общая сумма расходов:</h2>
          <div className="total-amount">{totalAmount.toFixed(2)} руб</div>
        </section>

        <section className="expenses-list">
          <h2>Список расходов</h2>
          {expenses.length === 0 ? (
            <p className="no-expenses">Пока нет расходов. Добавьте первую запись!</p>
          ) : (
            <ul>
              {expenses.map(expense => (
                <li key={expense.id} className="expense-item">
                  <span className="expense-title">{expense.title}</span>
                  <span className="expense-amount">{expense.amount.toFixed(2)} руб</span>
                  <button 
                    onClick={() => deleteExpense(expense.id)}
                    className="delete-btn"
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
