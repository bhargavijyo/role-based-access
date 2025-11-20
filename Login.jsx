import { useState, useContext } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Login(){
  const [form, setForm] = useState({ username: '', password: '' });
  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/login', form);
      localStorage.setItem('token', res.data.token);
      setUser(res.data.user);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Error');
    }
  };

  return (
    <div className="page">
      <h2>Login</h2>
      <form onSubmit={submit}>
        <div><input name="username" placeholder="username" value={form.username} onChange={handle} required /></div>
        <div><input type="password" name="password" placeholder="password" value={form.password} onChange={handle} required /></div>
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
