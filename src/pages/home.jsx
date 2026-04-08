import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const res = await API.get("/expenses");
      setExpenses(res.data);
    } catch (err) {
      setError("Failed to fetch expenses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const deleteExpense = async (id) => {
    try {
      await API.delete(`/expenses/${id}`);
      fetchExpenses();
    } catch {
      alert("Delete failed");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>Expense List</h2>

      <button onClick={() => navigate("/add")}>Add Expense</button>

      {expenses.map((exp) => (
        <div key={exp._id} style={{ border: "1px solid", margin: "10px", padding: "10px" }}>
          <h4>{exp.title}</h4>
          <p>Amount: ₹{exp.amount}</p>
          <p>Category: {exp.category}</p>
          <p>Date: {new Date(exp.date).toLocaleDateString()}</p>

          <button onClick={() => navigate(`/edit/${exp._id}`)}>Edit</button>
          <button onClick={() => deleteExpense(exp._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default Home;