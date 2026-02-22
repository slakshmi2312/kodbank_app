import { motion } from 'framer-motion';
import { HiOutlineCurrencyRupee } from 'react-icons/hi2';

export default function BalanceCard({ balance, loading }) {
  const displayBalance =
    balance != null ? `₹${Number(balance).toLocaleString('en-IN')}` : '••••••';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary to-[#1a365d] p-6 sm:p-8 text-white shadow-xl border border-white/10"
    >
      <div className="absolute top-0 right-0 w-40 h-40 bg-secondary/20 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/20 rounded-full translate-y-1/2 -translate-x-1/2" />
      <div className="relative z-10">
        <div className="flex items-center gap-2 text-white/70 text-sm font-medium mb-2">
          <HiOutlineCurrencyRupee className="w-5 h-5" />
          <span>Available Balance</span>
        </div>
        <div className="text-3xl sm:text-4xl font-bold tracking-tight">
          {loading ? (
            <span className="inline-flex items-center gap-2">
              <span className="w-6 h-6 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              Loading...
            </span>
          ) : (
            displayBalance
          )}
        </div>
        <p className="text-white/60 text-sm mt-2">Kodbank • Secure Banking</p>
      </div>
    </motion.div>
  );
}
