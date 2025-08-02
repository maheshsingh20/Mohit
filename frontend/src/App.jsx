import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Login from './components/Login';
import Signup from './components/Signup';
import TodoList from './components/TodoList';
import { AuthContext } from './contexts/AuthContext';

export default function App() {
  const { user, logout } = React.useContext(AuthContext);

  return (
    <Router>
      <nav className="bg-gray-900 text-white p-4 flex justify-between">
        <Link to="/" className="text-xl font-bold">MERN TODO</Link>
        <div>
          {!user ? (
            <>
              <Link to="/login" className="mr-4">Login</Link>
              <Link to="/signup">Signup</Link>
            </>
          ) : (
            <button onClick={logout} className="bg-red-500 px-3 py-1 rounded">Logout</button>
          )}
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<TodoList />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}
