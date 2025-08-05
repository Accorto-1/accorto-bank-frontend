import React, { useEffect, useState } from "react";
import axios from "axios";

const PublicView = () => {
  const [transactions, setTransactions] = useState([]);
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    axios.get("https://your-backend-url/api/transactions").then((res) => {
      setTransactions(res.data.slice(0, 5));
      const bal = res.data.reduce((acc, txn) => txn.type === "credit" ? acc + txn.amount : acc - txn.amount, 0);
      setBalance(bal);
    });
  }, []);

  return (
    <div className="container">
      <h2>Public View</h2>
      <h3>Balance: ₹{balance}</h3>
      <ul>
        {transactions.map((txn, i) => (
          <li key={i}>
            {txn.date.slice(0, 10)} - {txn.type.toUpperCase()} ₹{txn.amount} ({txn.method})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PublicView;
