import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, CheckCircle2, Circle, Trash2, Edit2, X, Check } from 'lucide-react';
import TodoItem from './components/TodoItem';

const API_URL = 'http://localhost:5000/api/todos';

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setIsLoading(true);
      const res = await axios.get(API_URL);
      setTodos(res.data);
      setError(null);
    } catch (err) {
      setError('Could not connect to the database. Make sure MySQL is running and credentials are correct.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const res = await axios.post(API_URL, { title });
      setTodos([res.data, ...todos]);
      setTitle('');
    } catch (err) {
      console.error(err);
      alert('Failed to add todo');
    }
  };

  const handleToggle = async (id, currentStatus) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`, { completed: !currentStatus });
      setTodos(todos.map(todo => todo.id === id ? res.data : todo));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTodos(todos.filter(todo => todo.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = async (id, newTitle) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`, { title: newTitle });
      setTodos(todos.map(todo => todo.id === id ? res.data : todo));
    } catch (err) {
      console.error(err);
    }
  };

  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="bg-slate-800/50 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-700 w-full max-w-2xl p-6 md:p-8">
        
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
            Tasks
          </h1>
          <p className="text-slate-400">
            {todos.length} total • {completedCount} completed
          </p>
        </header>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-200 p-4 rounded-xl mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleAddTodo} className="relative mb-8">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            className="w-full bg-slate-900/50 border border-slate-700 text-slate-100 rounded-2xl py-4 pl-6 pr-16 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all placeholder:text-slate-500"
          />
          <button
            type="submit"
            disabled={!title.trim()}
            className="absolute right-2 top-2 bottom-2 bg-purple-600 hover:bg-purple-500 disabled:bg-slate-700 text-white p-2 rounded-xl transition-colors flex items-center justify-center aspect-square"
          >
            <Plus size={24} />
          </button>
        </form>

        <div className="space-y-3">
          {isLoading ? (
            <div className="text-center text-slate-500 py-8 animate-pulse">Loading tasks...</div>
          ) : todos.length === 0 ? (
            <div className="text-center text-slate-500 py-8">
              No tasks yet. Add one above!
            </div>
          ) : (
            todos.map(todo => (
              <TodoItem 
                key={todo.id} 
                todo={todo} 
                onToggle={() => handleToggle(todo.id, todo.completed)} 
                onDelete={() => handleDelete(todo.id)}
                onEdit={(newTitle) => handleEdit(todo.id, newTitle)}
              />
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default App;
