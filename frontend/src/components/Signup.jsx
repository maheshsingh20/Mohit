import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Signup = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    avatarUrl: ''
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:4002/auth/signup', form);
      navigate('/login');
    } catch (err) {
      console.error('Signup error:', err); // this will log the AxiosError
      alert(err.response?.data?.error || 'Signup failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-10 space-y-4">
      <h2 className="text-2xl font-bold">Signup</h2>
      <input
        className="w-full p-2 border"
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />
      <input
        className="w-full p-2 border"
        placeholder="Email"
        type="email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
      />
      <input
        className="w-full p-2 border"
        placeholder="Password"
        type="password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        required
      />
      <input
        className="w-full p-2 border"
        placeholder="Avatar URL (optional)"
        value={form.avatarUrl}
        onChange={(e) => setForm({ ...form, avatarUrl: e.target.value })}
      />
      <button className="bg-green-500 text-white px-4 py-2 rounded" type="submit">
        Signup
      </button>
    </form>
  );
};

export default Signup;
