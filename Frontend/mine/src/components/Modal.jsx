import React, { useState } from 'react';
import { X, Lock, Mail } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Modal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      if (data.success) {
        toast.success('Login Successful! Welcome, Admin.');
        localStorage.setItem('admin_token', 'marmuf_authenticated');
        onClose();
        navigate('/admin/dashboard');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />
      <div className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="absolute right-4 top-4">
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-8">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-primary-50 rounded-full border border-primary-100 shadow-inner">
              <Lock className="w-8 h-8 text-primary-600" />
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-center text-gray-800">Admin Login</h2>
          <p className="text-center text-gray-500 mt-2 mb-8">Access the multi-business lead dashboard</p>
          
          <form className="space-y-4" onSubmit={handleLogin}>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address" 
                className="w-full pl-10 p-3.5 border rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all" 
                required
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password" 
                className="w-full pl-10 p-3.5 border rounded-xl focus:ring-2 focus:ring-primary-500 outline-none transition-all" 
                required
              />
            </div>
            
            <button 
              disabled={loading}
              className={`w-full py-4 rounded-xl text-white font-bold text-lg transition-all shadow-lg shadow-primary-100 mt-4 flex justify-center items-center ${loading ? 'bg-primary-400 cursor-not-allowed' : 'bg-primary-600 hover:bg-primary-700 active:scale-[0.98]'}`}
            >
              {loading ? 'Authenticating...' : 'Sign In'}
            </button>
          </form>
          
          <div className="mt-8 text-center text-sm text-gray-400 border-t pt-6 border-gray-100">
            Powered by Marmuf Lead Management System
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
