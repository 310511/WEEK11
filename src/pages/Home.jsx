import React, { useReducer, useState } from 'react';
import { todoReducer } from '../reducers/todoReducer';
import { PlusCircle, CheckCircle, Circle, Trash2 } from 'lucide-react';

const Home = () => {
  const [todos, dispatch] = useReducer(todoReducer, []);
  const [inputValue, setInputValue] = useState('');

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      dispatch({ type: 'ADD_TODO', payload: inputValue.trim() });
      setInputValue('');
    }
  };

  return (
    <div className="page-container fade-in">
      <div className="header-section">
        <h1 className="title">Dashboard & Tasks</h1>
        <p className="subtitle">Manage your complex state using useReducer</p>
      </div>

      <div className="card">
        <form onSubmit={handleAddTodo} className="todo-form">
          <input
            type="text"
            className="input-field"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Add a new task..."
          />
          <button type="submit" className="btn btn-primary">
            <PlusCircle size={20} />
            Add
          </button>
        </form>

        <ul className="todo-list">
          {todos.length === 0 ? (
            <p className="empty-state">No tasks available. Add some tasks above!</p>
          ) : (
            todos.map(todo => (
              <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                <button
                  className="todo-toggle"
                  onClick={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}
                >
                  {todo.completed ? (
                    <CheckCircle className="icon-success" size={24} />
                  ) : (
                    <Circle className="icon-muted" size={24} />
                  )}
                </button>
                <span className="todo-text">{todo.text}</span>
                <button
                  className="todo-delete"
                  onClick={() => dispatch({ type: 'DELETE_TODO', payload: todo.id })}
                >
                  <Trash2 size={20} />
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};

export default Home;
