import { useEffect, useState } from "react";
import API from "../../services/api";

function ExpenseList() {
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    const res = await API.get("/expenses");
    setExpenses(res.data);
  };

  const deleteExpense = async (id) => {
    await API.delete(`/expenses/${id}`);
    fetchExpenses();
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <div>
      <h2>Expenses</h2>
      {expenses.map((exp) => (
        <div key={exp._id}>
          <h4>{exp.title}</h4>
          <p>{exp.amount}</p>
          <button onClick={() => deleteExpense(exp._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;