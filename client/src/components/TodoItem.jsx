import React, { useState, useRef, useEffect } from 'react';
import { Circle, CheckCircle2, Trash2, Edit2, Check, X } from 'lucide-react';

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editTitle.trim() && editTitle !== todo.title) {
      onEdit(editTitle.trim());
    } else {
      setEditTitle(todo.title);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setEditTitle(todo.title);
      setIsEditing(false);
    }
  };

  return (
    <div className={`group flex items-center justify-between p-4 rounded-2xl transition-all duration-300 ${todo.completed ? 'bg-slate-800/30' : 'bg-slate-800/80 hover:bg-slate-700/80'} border border-slate-700/50`}>
      {isEditing ? (
        <form onSubmit={handleSubmit} className="flex-1 flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-slate-900 border border-purple-500/50 text-slate-100 rounded-lg px-3 py-1.5 focus:outline-none focus:border-purple-500"
          />
          <button type="submit" className="text-green-400 hover:text-green-300 p-1">
            <Check size={20} />
          </button>
          <button type="button" onClick={() => { setIsEditing(false); setEditTitle(todo.title); }} className="text-slate-400 hover:text-slate-300 p-1">
            <X size={20} />
          </button>
        </form>
      ) : (
        <>
          <div 
            className="flex-1 flex items-center gap-4 cursor-pointer"
            onClick={onToggle}
          >
            <button className={`transition-colors ${todo.completed ? 'text-green-400' : 'text-slate-400 hover:text-purple-400'}`}>
              {todo.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
            </button>
            <span className={`text-lg transition-all duration-300 ${todo.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
              {todo.title}
            </span>
          </div>
          
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button 
              onClick={() => setIsEditing(true)}
              className="p-2 text-slate-400 hover:text-purple-400 transition-colors rounded-lg hover:bg-slate-700"
            >
              <Edit2 size={18} />
            </button>
            <button 
              onClick={onDelete}
              className="p-2 text-slate-400 hover:text-red-400 transition-colors rounded-lg hover:bg-slate-700"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
