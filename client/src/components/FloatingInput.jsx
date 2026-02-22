import { useState } from 'react';
import { motion } from 'framer-motion';

export default function FloatingInput({
  id,
  name,
  type = 'text',
  label,
  value,
  onChange,
  required,
  autoComplete,
  placeholder,
  error,
  rightIcon,
  ...props
}) {
  const [focused, setFocused] = useState(false);
  const filled = value && String(value).trim().length > 0;

  return (
    <div className="relative">
      <motion.input
        id={id || name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className={`
          w-full px-4 pt-5 pb-2 rounded-xl border-2 bg-white/80 text-primary
          transition-all duration-200
          ${error ? 'border-red-400 focus:border-red-500' : 'border-white/40 focus:border-secondary'}
          focus:bg-white focus:ring-2 focus:ring-secondary/20
          placeholder:text-transparent
          ${rightIcon ? 'pr-12' : ''}
        `}
        {...props}
      />
      <motion.label
        htmlFor={id || name}
        className="absolute left-4 transition-all duration-200 pointer-events-none text-primary/60"
        initial={false}
        animate={{
          top: focused || filled ? 8 : 18,
          fontSize: focused || filled ? 12 : 15,
        }}
      >
        {label}
      </motion.label>
      {rightIcon && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-primary/50">
          {rightIcon}
        </div>
      )}
      {error && (
        <p className="mt-1.5 text-sm text-red-500" role="alert">{error}</p>
      )}
    </div>
  );
}
