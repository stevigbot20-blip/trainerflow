/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0f111a',
        foreground: '#cbd5e1',
        card: 'rgba(255, 255, 255, 0.05)',
        cardForeground: '#cbd5e1',
        primary: '#a78bfa',
        'primary-foreground': '#ffffff',
        secondary: '#cbd5e1',
        'secondary-foreground': '#ffffff',
        muted: '#1e2332',
        'muted-foreground': '#cbd5e1',
        accent: '#a78bfa',
        'accent-foreground': '#ffffff',
        destructive: '#ef4444',
        'destructive-foreground': '#ffffff',
        border: '#1e2332',
        input: '#1e2332',
        ring: '#a78bfa',
      },
      borderRadius: {
        lg: '1rem',
        md: '0.75rem',
        sm: '0.5rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0, 0, 0, 0.37)',
        'glass-lg': '0 16px 48px rgba(0, 0, 0, 0.37)',
        'card': '0 4px 20px rgba(0, 0, 0, 0.15)',
        'glass-primary': '0 8px 32px rgba(167, 139, 250, 0.3)',
        'glass-primary-lg': '0 16px 48px rgba(167, 139, 250, 0.3)',
        'purple': '0 0 16px rgba(167, 139, 250, 0.4)',
        'purple-lg': '0 0 24px rgba(167, 139, 250, 0.5)',
        'accent': '0 0 16px rgba(124, 58, 237, 0.6)',
        'accent-lg': '0 0 24px rgba(124, 58, 237, 0.8)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-primary': 'linear-gradient(135deg, #0f111a 0%, #1e2332 100%)',
        'gradient-purple': 'linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)',
        'gradient-purple-light': 'linear-gradient(135deg, #c4b5fd 0%, #a78bfa 100%)',
        'gradient-accent': 'linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
