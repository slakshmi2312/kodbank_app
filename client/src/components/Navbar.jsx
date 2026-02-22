import { motion } from 'framer-motion';
import { HiOutlineLogout, HiOutlineUser } from 'react-icons/hi';
import { getUsernameFromCookie } from '../utils/auth';

export default function Navbar({ onLogout }) {
  const username = getUsernameFromCookie();

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 glass-card border-0 border-b border-white/20 rounded-none"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <div className="flex items-center gap-2">
          <span className="text-2xl" role="img" aria-label="bank">🏦</span>
          <span className="font-semibold text-primary text-xl tracking-tight">Kodbank</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-primary/80 text-sm">
            <HiOutlineUser className="w-4 h-4 text-secondary" />
            <span>{username || 'Account'}</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-primary bg-white/80 hover:bg-white border border-white/40 shadow-sm transition-colors"
          >
            <HiOutlineLogout className="w-4 h-4" />
            <span>Logout</span>
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
}
