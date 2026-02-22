import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineEye, HiOutlineEyeOff } from 'react-icons/hi';
import { login as apiLogin } from '../api';
import AuthLayout from './AuthLayout';
import FloatingInput from '../components/FloatingInput';
import { toast } from 'react-hot-toast';

export default function Login() {
  const navigate = useNavigate();
  const [uname, setUname] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await apiLogin(uname, password);
      if (data.success) {
        toast.success('Welcome back!');
        navigate('/dashboard', { replace: true });
      } else {
        setError(data.message || 'Login failed');
        toast.error(data.message || 'Login failed');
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
    <AuthLayout title="Sign in" subtitle="Access your Kodbank account securely.">
      <form onSubmit={handleSubmit} className="space-y-5">
        <FloatingInput
          name="uname"
          label="Username"
          value={uname}
          onChange={(e) => { setUname(e.target.value); setError(''); }}
          required
          autoComplete="username"
        />
        <FloatingInput
          name="password"
          type={showPassword ? 'text' : 'password'}
          label="Password"
          value={password}
          onChange={(e) => { setPassword(e.target.value); setError(''); }}
          required
          autoComplete="current-password"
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
              Signing in...
            </span>
          ) : (
            'Login'
          )}
        </motion.button>
      </form>
      <p className="mt-6 text-center text-primary/70 text-sm">
        Don't have an account?{' '}
        <Link to="/register" className="font-medium text-secondary hover:underline">Register</Link>
      </p>
    </AuthLayout>
  );
}
