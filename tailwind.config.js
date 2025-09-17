/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220 15% 98%)',
        accent: 'hsl(150 60% 50%)',
        border: 'hsl(220 15% 85%)',
        primary: 'hsl(220 89% 60%)',
        surface: 'hsl(0 0% 100%)',
        'text-primary': 'hsl(220 15% 20%)',
        'text-secondary': 'hsl(220 10% 35%)',
        dark: {
          bg: 'hsl(220 15% 8%)',
          surface: 'hsl(220 15% 12%)',
          border: 'hsl(220 15% 20%)',
          'text-primary': 'hsl(220 15% 95%)',
          'text-secondary': 'hsl(220 10% 75%)',
        }
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(220, 10%, 4%, 0.08)',
        'modal': '0 12px 40px hsla(220, 10%, 4%, 0.16)',
      },
      animation: {
        'fade-in': 'fadeIn 300ms cubic-bezier(0.22,1,0.36,1)',
        'slide-in': 'slideIn 300ms cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      }
    },
  },
  plugins: [],
}