import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useLocation, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';

export default function Login() {
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const submit = async (event) => {
    event.preventDefault();
    try {
      await login(email, password);
      toast.success('Welcome back');
      navigate(location.state?.from || '/admin/dashboard', { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mx-auto grid min-h-[80vh] max-w-md place-items-center px-4">
      <form onSubmit={submit} className="card w-full p-6">
        <Lock className="text-cyan" />
        <h1 className="mt-4 text-2xl font-bold text-white">Admin login</h1>
        <div className="mt-6 grid gap-4">
          <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input className="input" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button className="btn-primary justify-center">Sign in</button>
        </div>
      </form>
    </motion.main>
  );
}
