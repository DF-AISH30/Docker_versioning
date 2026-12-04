"use client";
import { useEffect, useState } from "react";

type Expense = { id: number; title: string; amount: string };
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export default function Home() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [backendVersion, setBackendVersion] = useState("");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editAmount, setEditAmount] = useState("");

  const load = async () => {
    const res = await fetch(`${API_URL}/expenses`);
    const json = await res.json();
    setBackendVersion(json.version);
    setExpenses(json.data);
  };

  useEffect(() => { load(); }, []);

  const addExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount) return;
    await fetch(`${API_URL}/expenses`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, amount: parseFloat(amount) }),
    });
    setTitle("");
    setAmount("");
    load();
  };

  const startEdit = (item: Expense) => {
    setEditingId(item.id);
    setEditTitle(item.title);
    setEditAmount(item.amount);
  };

  const saveEdit = async (id: number) => {
    await fetch(`${API_URL}/expenses/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editTitle, amount: parseFloat(editAmount) }),
    });
    setEditingId(null);
    load();
  };

  const deleteExpense = async (id: number) => {
    await fetch(`${API_URL}/expenses/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <main className="max-w-lg mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Expense Tracker</h1>
        <div className="flex gap-2 text-xs font-mono">
          <span className="px-2 py-1 bg-emerald-600 text-white rounded">UI v3.0</span>
          <span className="px-2 py-1 bg-slate-700 text-white rounded">API v{backendVersion}</span>
        </div>
      </div>

      <form onSubmit={addExpense} className="flex gap-2">
        <input
          className="border p-2 rounded flex-1 text-black"
          placeholder="Expense title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="border p-2 rounded w-28 text-black"
          type="number"
          step="0.01"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Add</button>
      </form>

      <ul className="space-y-2">
        {expenses.map((item) => (
          <li key={item.id} className="border p-3 rounded flex justify-between items-center gap-2">
            {editingId === item.id ? (
              <>
                <input className="border p-1 rounded flex-1 text-black" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
                <input className="border p-1 rounded w-24 text-black" type="number" step="0.01" value={editAmount} onChange={(e) => setEditAmount(e.target.value)} />
                <button onClick={() => saveEdit(item.id)} className="text-xs bg-emerald-600 text-white px-2 py-1 rounded">Save</button>
                <button onClick={() => setEditingId(null)} className="text-xs bg-slate-500 text-white px-2 py-1 rounded">Cancel</button>
              </>
            ) : (
              <>
                <span>{item.title} — <strong>₹{item.amount}</strong></span>
                <div className="flex gap-2">
                  <button onClick={() => startEdit(item)} className="text-xs bg-amber-600 text-white px-3 py-1 rounded">Edit</button>
                  <button onClick={() => deleteExpense(item.id)} className="text-xs bg-red-600 text-white px-3 py-1 rounded">Delete</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}