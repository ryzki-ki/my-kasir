import { createContext, useContext, useState } from "react";

const TransactionsContext = createContext(null);

const initialTransactions = [
  {
    id: "TXN-88210",
    date: "2023-10-14T14:20:00",
    total: 145000,
    items: [
      { name: "Espresso Blend", qty: 2, price: 70000 },
      { name: "Pastry Box", qty: 1, price: 75000 },
    ],
  },
  {
    id: "TXN-88209",
    date: "2023-10-14T12:45:00",
    total: 32000,
    items: [{ name: "Latte Regular", qty: 1, price: 32000 }],
  },
  {
    id: "TXN-88200",
    date: "2023-10-13T18:10:00",
    total: 210000,
    items: [
      { name: "Coffee Bean 1kg", qty: 1, price: 180000 },
      { name: "Filter Paper", qty: 1, price: 30000 },
    ],
  },
];

export function TransactionsProvider({ children }) {
  const [transactions, setTransactions] = useState(initialTransactions);

  const addTransaction = ({ items, total, cash = 0, change = 0 }) => {
    const id = `TXN-${Math.floor(10000 + Math.random() * 90000)}`;
    const txn = {
      id,
      date: new Date().toISOString(),
      total,
      cash,
      change,
      items: items.map((i) => ({
        name: i.name,
        qty: i.qty,
        price: i.price * i.qty,
      })),
    };
    setTransactions((prev) => [txn, ...prev]);
    return txn;
  };

  return (
    <TransactionsContext.Provider value={{ transactions, addTransaction }}>
      {children}
    </TransactionsContext.Provider>
  );
}

export function useTransactions() {
  return useContext(TransactionsContext);
}
