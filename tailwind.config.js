/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#667eea', // Beautiful Indigo
          secondary: '#764ba2', // Purple
          accent: '#4facfe', // Cyan
          success: '#a8edea', // Mint
          warning: '#ff9a9e', // Coral
          error: '#f093fb', // Pink
        },
        light: {
          bg: '#fefefe',
          surface: '#f8faff',
          card: '#ffffff',
          border: '#e2e8f0',
          text: '#1a1a2e',
          textSecondary: '#4a5568',
        },
        dark: {
          bg: '#0f172a',
          surface: '#1e293b',
          card: '#334155',
          border: '#475569',
          text: '#f1f5f9',
          textSecondary: '#94a3b8',
        },
        panel: {
          900: '#0f1720',
          800: '#121a24',
          700: '#1a2430',
        },
      },
      fontFamily: {
        display: ['Poppins', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      dropShadow: {
        glow: '0 0 12px rgba(99, 102, 241, 0.8)',
        'glow-lg': '0 0 20px rgba(99, 102, 241, 0.6)',
      },
      backgroundImage: {
        grid: 'radial-gradient(circle at center, rgba(99, 102, 241, 0.08) 1px, transparent 1px)',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      screens: {
        'xs': '475px',
        '3xl': '1600px',
      },
    },
  },
  plugins: [],
}


