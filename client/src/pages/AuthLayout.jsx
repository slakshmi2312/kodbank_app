import { motion } from 'framer-motion';
import { HiOutlineShieldCheck } from 'react-icons/hi';

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen bg-animated-gradient flex flex-col sm:flex-row">
      {/* Left: Branding panel */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="hidden sm:flex sm:w-1/2 lg:w-[45%] bg-auth-brand flex-col justify-center items-center p-12 text-white"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-6xl mb-6"
          role="img"
          aria-label="bank"
        >
          🏦
        </motion.div>
        <h2 className="text-3xl font-bold tracking-tight text-center">Kodbank</h2>
        <p className="text-white/80 text-center mt-3 text-lg">Secure Digital Banking</p>
        <div className="flex items-center gap-2 mt-8 text-white/70 text-sm">
          <HiOutlineShieldCheck className="w-5 h-5 text-secondary" />
          <span>Your data is protected</span>
        </div>
      </motion.div>

      {/* Right: Form */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="flex-1 flex items-center justify-center p-6 sm:p-10"
      >
        <div className="w-full max-w-md">
          <div className="sm:hidden text-center mb-8">
            <span className="text-3xl" role="img" aria-label="bank">🏦</span>
            <h1 className="text-2xl font-bold text-primary mt-2">Kodbank</h1>
            <p className="text-primary/60 text-sm mt-1">Secure Digital Banking</p>
          </div>
          <div className="glass-card rounded-3xl p-8 sm:p-10 border border-white/30 shadow-glass">
            <h2 className="text-2xl font-semibold text-primary">{title}</h2>
            <p className="text-primary/60 text-sm mt-1">{subtitle}</p>
            <div className="mt-8">
              {children}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
