import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  HiOutlineCurrencyDollar,
  HiOutlineArchiveBox,
  HiOutlineArrowRightOnRectangle,
} from 'react-icons/hi2';
import { getBalance } from '../api';
import Navbar from '../components/Navbar';
import BalanceCard from '../components/BalanceCard';
import ActionCard from '../components/ActionCard';
import AnimatedModal from '../components/AnimatedModal';
import { toast } from 'react-hot-toast';

function fireConfetti() {
  const count = 120;
  const defaults = { origin: { y: 0.6 }, zIndex: 9999 };
  function fire(particleRatio, opts) {
    confetti({ ...defaults, ...opts, particleCount: Math.floor(count * particleRatio) });
  }
  fire(0.25, { spread: 26, startVelocity: 55 });
  fire(0.2, { spread: 60 });
  fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
  fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
  fire(0.1, { spread: 120, startVelocity: 45 });
}

export default function UserDashboard() {
  const navigate = useNavigate();
  const [balance, setBalance] = useState(null);
  const [balanceLoading, setBalanceLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [error, setError] = useState('');

  const handleCheckBalance = async () => {
    setError('');
    setBalanceLoading(true);
    try {
      const data = await getBalance();
      if (data.success) {
        setBalance(data.balance);
        setModalOpen(true);
        setTimeout(fireConfetti, 300);
        toast.success('Balance loaded!');
      } else {
        if (data.message?.includes('token') || data.message?.includes('Authentication')) {
          toast.error('Session expired. Please login again.');
          navigate('/login', { replace: true });
          return;
        }
        setError(data.message || 'Failed to fetch balance');
        toast.error(data.message || 'Failed to fetch balance');
      }
    } catch (err) {
      setError('Network error. Please try again.');
      toast.error('Network error. Please try again.');
    } finally {
      setBalanceLoading(false);
    }
  };

  const handleLogout = () => {
    document.cookie = 'kodbank_token=; path=/; max-age=0';
    toast.success('Signed out');
    navigate('/login', { replace: true });
  };

  const handleTransactionHistory = () => {
    toast('Transaction History — Coming soon', { icon: '📋' });
  };

  const handleTransferMoney = () => {
    toast('Transfer Money — Coming soon', { icon: '💸' });
  };

  return (
    <div className="min-h-screen bg-animated-gradient">
      <Navbar onLogout={handleLogout} />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <h1 className="text-2xl font-semibold text-primary">Dashboard</h1>
          <p className="text-primary/60 text-sm mt-1">Welcome back. Manage your account below.</p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <BalanceCard balance={balance} loading={balanceLoading} />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="space-y-4"
          >
            <ActionCard
              icon={HiOutlineCurrencyDollar}
              title="Check Balance"
              description="View your current balance"
              onClick={handleCheckBalance}
              disabled={balanceLoading}
              loading={balanceLoading}
            />
            <ActionCard
              icon={HiOutlineArchiveBox}
              title="Transaction History"
              description="View past transactions"
              onClick={handleTransactionHistory}
            />
            <ActionCard
              icon={HiOutlineArrowRightOnRectangle}
              title="Transfer Money"
              description="Send money to another account"
              onClick={handleTransferMoney}
            />
          </motion.div>
        </div>

        {error && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 text-sm text-red-500 bg-red-50 px-4 py-3 rounded-xl"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </main>

      <AnimatedModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        balance={balance}
      />
    </div>
  );
}
