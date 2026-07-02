import React, { useState } from "react";
import { useTodo } from "../context";

function TodoItem({ todo }) {
  const [isTodoEditable, setIsTodoEditable] = useState(false);
  const [todoMsg, setTodoMsg] = useState(todo.todo);

  const { updateTodo, toggleCompete, deleteTodo } = useTodo();

  const editTodo = () => {
    updateTodo(todo.id, { ...todo, todo: todoMsg });
    setIsTodoEditable(false);
  };

  const toggleCompleted = () => {
    toggleCompete(todo.id);
  };

  return (
    <div
      className={`group flex items-center gap-3 rounded-2xl border-l-4 bg-white px-4 py-3 shadow-sm transition-all duration-200 hover:shadow-md ${
        todo.completed ? "border-l-emerald-400" : "border-l-indigo-400"
      }`}
    >
      {/* Custom checkbox */}
      <label className="relative flex items-center justify-center shrink-0 cursor-pointer">
        <input
          type="checkbox"
          className="peer sr-only"
          checked={todo.completed}
          onChange={toggleCompleted}
        />
        <span className="w-5 h-5 rounded-full border-2 border-slate-300 peer-checked:border-emerald-500 peer-checked:bg-emerald-500 transition-colors duration-200 flex items-center justify-center">
          {todo.completed && (
            <svg viewBox="0 0 24 24" className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </span>
      </label>

      {/* Todo text */}
      <input
        type="text"
        className={`w-full bg-transparent outline-none text-sm rounded-lg transition-colors duration-150 ${
          isTodoEditable ? "ring-1 ring-indigo-200 px-2 py-1 bg-indigo-50/50" : "px-0"
        } ${todo.completed ? "line-through text-slate-400" : "text-slate-700"}`}
        value={todoMsg}
        onChange={(e) => setTodoMsg(e.target.value)}
        readOnly={!isTodoEditable}
      />

      {/* Actions */}
      <div className="flex items-center gap-1.5 opacity-70 group-hover:opacity-100 transition-opacity">
        <button
          className="inline-flex w-8 h-8 rounded-lg items-center justify-center text-sm bg-slate-50 border border-slate-200 hover:bg-indigo-50 hover:border-indigo-200 disabled:opacity-40 disabled:hover:bg-slate-50 transition-colors"
          onClick={() => {
            if (todo.completed) return;
            if (isTodoEditable) editTodo();
            else setIsTodoEditable((prev) => !prev);
          }}
          disabled={todo.completed}
        >
          {isTodoEditable ? "💾" : "✏️"}
        </button>
        <button
          className="inline-flex w-8 h-8 rounded-lg items-center justify-center text-sm bg-slate-50 border border-slate-200 hover:bg-rose-50 hover:border-rose-200 transition-colors"
          onClick={() => deleteTodo(todo.id)}
        >
          ❌
        </button>
      </div>
    </div>
  );
}

export default TodoItem;