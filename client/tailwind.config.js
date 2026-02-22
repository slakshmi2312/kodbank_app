/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0B1C2D',
        secondary: '#2ECC71',
        accent: '#F5B041',
        'glass': 'rgba(255, 255, 255, 0.08)',
        'glass-border': 'rgba(255, 255, 255, 0.12)',
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-bg': 'linear-gradient(135deg, #f8fafc 0%, #e0f2fe 50%, #f0f9ff 100%)',
        'auth-brand': 'linear-gradient(180deg, #0B1C2D 0%, #1a365d 100%)',
        'btn-primary': 'linear-gradient(135deg, #2ECC71 0%, #27ae60 100%)',
        'btn-gold': 'linear-gradient(135deg, #F5B041 0%, #e67e22 100%)',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(11, 28, 45, 0.12), 0 0 0 1px rgba(255,255,255,0.1)',
        'glass-hover': '0 12px 40px rgba(11, 28, 45, 0.18), 0 0 0 1px rgba(255,255,255,0.15)',
        'balance-glow': '0 0 40px rgba(46, 204, 113, 0.3), 0 0 80px rgba(245, 176, 65, 0.2)',
      },
      animation: {
        'gradient': 'gradient 8s ease infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
