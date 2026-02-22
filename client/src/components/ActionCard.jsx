import { motion } from 'framer-motion';

export default function ActionCard({ icon: Icon, title, description, onClick, disabled, loading }) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: disabled ? 1 : 1.02, y: disabled ? 0 : -4 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      onClick={onClick}
      disabled={disabled}
      className="w-full text-left glass-card rounded-2xl p-6 border border-white/30 hover:border-secondary/30 hover:shadow-glass-hover transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:y-0 group"
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center text-2xl text-primary group-hover:from-secondary/30 group-hover:to-accent/30 transition-colors">
          {typeof Icon === 'function' ? <Icon className="w-6 h-6 text-secondary" /> : Icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-primary text-lg">{title}</h3>
          <p className="text-primary/60 text-sm mt-1">{description}</p>
          {loading && (
            <span className="inline-flex items-center gap-2 mt-3 text-sm text-secondary">
              <span className="w-4 h-4 border-2 border-secondary/40 border-t-secondary rounded-full animate-spin" />
              Processing...
            </span>
          )}
        </div>
      </div>
    </motion.button>
  );
}
