import React, { useState } from 'react';

const TodoForm = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd({ text, imageUrl });
      setText('');
      setImageUrl('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input className="w-full p-2 border" placeholder="Todo text" value={text} onChange={e => setText(e.target.value)} required />
      <input className="w-full p-2 border" placeholder="Image URL (optional)" value={imageUrl} onChange={e => setImageUrl(e.target.value)} />
      <button className="bg-blue-600 text-white px-4 py-2 rounded">Add Todo</button>
    </form>
  );
};

export default TodoForm;