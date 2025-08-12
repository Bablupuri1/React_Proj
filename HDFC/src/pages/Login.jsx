// src/pages/Login.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login({ onLogin }) {
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  
  const handleSubmit = (e) => 
    {
    e.preventDefault();
    
    if (adminId === 'admin' && password === 'admin123')
       {
           onLogin();
           navigate('/dashboard');
    } else {
      alert("Invalid Admin ID or Password");
    }
  };

  return (
    <div className="container my-5">
      <h3 className="text-center mb-4">Admin Login</h3>
      <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: '400px' }}>
        <div className="mb-3">
          <label className="form-label">Admin ID</label>
          <input type="text" className="form-control" value={adminId} onChange={(e) => setAdminId(e.target.value)} />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button type="submit" className="btn btn-primary w-100">Login</button>
      </form>
    </div>
  );
}
