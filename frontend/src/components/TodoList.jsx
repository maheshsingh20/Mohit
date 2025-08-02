import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import TodoForm from './TodoForm';
import { AuthContext } from '../contexts/AuthContext';

const TodoList = () => {
  const { user } = useContext(AuthContext);
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:4002/todos')
      .then(res => setTodos(res.data))
      .catch(err => console.error(err));
  }, []);

  const addTodo = async ({ text, imageUrl }) => {
    const res = await axios.post('http://localhost:4002/todos', { text, imageUrl });
    setTodos([...todos, res.data]);
  };

  const updateStatus = async (id, status) => {
    const res = await axios.put(`http://localhost:4002/todos/${id}`, { status });
    setTodos(todos.map(todo => todo._id === id ? res.data : todo));
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 space-y-6">
      {user && <TodoForm onAdd={addTodo} />}
      {todos.map(todo => (
        <div key={todo._id} className="p-4 border rounded shadow">
          <div className="flex justify-between">
            <div>
              <p className="text-lg font-semibold">{todo.text}</p>
              {todo.imageUrl && <img src={todo.imageUrl} alt="todo" className="w-32 mt-2" />}
             <p className="text-sm text-gray-600">
  By {todo.user?.name}
</p>
<p className="text-xs text-gray-500">
  Created: {new Date(todo.createdAt).toLocaleString()}
</p>
<p className="text-xs text-gray-500">
  Updated: {new Date(todo.updatedAt).toLocaleString()}
</p>

            </div>
            {user?._id === todo.user?._id && (
              <select value={todo.status} onChange={e => updateStatus(todo._id, e.target.value)} className="border p-1">
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
              </select>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TodoList;
