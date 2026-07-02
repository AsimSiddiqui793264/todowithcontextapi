import React, { useState } from "react";
import { useTodo } from "../context";

function TodoForm() {
  const [todo, setTodo] = useState("");
  const { addTodo } = useTodo();

  const add = (e) => {
    e.preventDefault();
    if (!todo.trim()) return;
    addTodo({ todo, completed: false });
    setTodo("");
  };

  return (
    <form onSubmit={add} className="flex items-center gap-2 bg-white/70 backdrop-blur-sm p-2 rounded-2xl shadow-sm border border-indigo-100">
      <input
        type="text"
        placeholder="What needs to be done?"
        className="w-full bg-transparent px-3 py-2 text-slate-700 placeholder:text-slate-400 outline-none"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />
      <button
        type="submit"
        className="shrink-0 rounded-xl px-4 py-2 font-medium text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition-all duration-150 shadow-sm shadow-indigo-300"
      >
        Add
      </button>
    </form>
  );
}

export default TodoForm;