import { useRef, useState } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const inputRef = useRef();

  
  const handleAddTodo = () => {
    const text = inputRef.current.value.trim();
    if (text === "") return;
    setTodos([...todos, { text, done: false }]);
    inputRef.current.value = "";
  };

  const toggleTodo = (index) => {
    const newTodos = [...todos];
    newTodos[index].done = !newTodos[index].done;
    setTodos(newTodos);
  };

  const deleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div className="App">
      <h2>✅ To Do List</h2>

      <ul>
        {todos.map((item, index) => (
          <li key={index} className="todo">
            <span
              onClick={() => toggleTodo(index)}
              className={item.done ? "task done" : "task"}
            >
              {item.text} {item.done && "✅"}
            </span>
            <button className="delete-btn" onClick={() => deleteTodo(index)}>
              ❌
            </button>
          </li>
        ))}
      </ul>

      <div className="input-area">
        <input ref={inputRef} placeholder="Enter your task..." />
        <button className="add-btn" onClick={handleAddTodo}>
          Add
        </button>
      </div>
    </div>
  );
}

export default App;
