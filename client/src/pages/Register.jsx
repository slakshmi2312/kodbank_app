import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineEye, HiOutlineEyeOff } from 'react-icons/hi';
import { register as apiRegister } from '../api';
import AuthLayout from './AuthLayout';
import FloatingInput from '../components/FloatingInput';
import { toast } from 'react-hot-toast';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    uid: '',
    uname: '',
    password: '',
    email: '',
    phone: '',
    role: 'customer',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await apiRegister(form);
      if (data.success) {
        toast.success('Account created! Please sign in.');
        navigate('/login', { replace: true });
      } else {
        const msg = data.message || 'Registration failed';
        setError(msg);
        toast.error(msg);
      }
    } catch (err) {
      const msg = err.message || 'Network error. Start the backend (npm run server).';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Create account" subtitle="Join Kodbank for secure digital banking.">
      <form onSubmit={handleSubmit} className="space-y-5">
        <FloatingInput
          name="uid"
          label="User ID"
          value={form.uid}
          onChange={handleChange}
          required
          autoComplete="username"
        />
        <FloatingInput
          name="uname"
          label="Username"
          value={form.uname}
          onChange={handleChange}
          required
        />
        <FloatingInput
          name="password"
          type={showPassword ? 'text' : 'password'}
          label="Password"
          value={form.password}
          onChange={handleChange}
          required
          autoComplete="new-password"
          rightIcon={
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="p-1 rounded-lg hover:bg-white/50 text-primary/60 hover:text-primary"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <HiOutlineEyeOff className="w-5 h-5" /> : <HiOutlineEye className="w-5 h-5" />}
            </button>
          }
        />
        <FloatingInput
          name="email"
          type="email"
          label="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <FloatingInput
          name="phone"
          type="tel"
          label="Phone"
          value={form.phone}
          onChange={handleChange}
          required
        />
        <div>
          <label htmlFor="role" className="block text-sm font-medium text-primary/70 mb-2">Role</label>
          <select
            id="role"
            name="role"
            value={form.role}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border-2 border-white/40 bg-white/80 text-primary focus:border-secondary focus:ring-2 focus:ring-secondary/20 focus:bg-white transition-all"
          >
            <option value="customer">Customer</option>
          </select>
        </div>
        {error && (
          <p className="text-sm text-red-500 bg-red-50 px-3 py-2 rounded-lg" role="alert">{error}</p>
        )}
        <motion.button
          type="submit"
          disabled={loading}
          whileHover={{ scale: loading ? 1 : 1.01 }}
          whileTap={{ scale: loading ? 1 : 0.99 }}
          className="w-full py-3.5 rounded-xl font-semibold text-white bg-btn-primary shadow-lg hover:shadow-xl transition-shadow disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="inline-flex items-center justify-center gap-2">
              <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              Registering...
            </span>
          ) : (
            'Register'
          )}
        </motion.button>
      </form>
      <p className="mt-6 text-center text-primary/70 text-sm">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-secondary hover:underline">Login</Link>
      </p>
    </AuthLayout>
  );
}
