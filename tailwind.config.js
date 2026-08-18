/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ebony: {
          DEFAULT: '#1A1E24',
          50: '#F4F5F6',
          100: '#E5E7EB',
          200: '#C7CBD1',
          800: '#232931',
          900: '#1A1E24',
          950: '#111418',
        },
        brass: {
          DEFAULT: '#C5A880',
          light: '#DBC5A6',
          hover: '#AC8E64',
          dark: '#8E734E',
          50: '#FBF8F4',
          100: '#F6F0E7',
          500: '#C5A880',
          600: '#AC8E64',
          700: '#8E734E',
        },
        ivory: {
          DEFAULT: '#FBFBF9',
          canvas: '#FBFBF9',
        },
        oat: {
          DEFAULT: '#F2EFE9',
          light: '#F8F6F2',
          dark: '#E7E3DC',
        },
        slate: {
          text: '#24292F',
        },
        smoky: {
          text: '#6E7781',
        },
        chiffon: {
          border: '#E6E2DA',
          light: '#F0ECE4',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'subtle': '0 2px 8px rgba(26, 30, 36, 0.04)',
        'elevated': '0 12px 32px rgba(26, 30, 36, 0.08)',
        'brass-glow': '0 8px 24px rgba(197, 168, 128, 0.25)',
      },
      animation: {
        'wave-bar-1': 'wave1 1.2s ease-in-out infinite',
        'wave-bar-2': 'wave2 1s ease-in-out infinite',
        'wave-bar-3': 'wave3 1.4s ease-in-out infinite',
        'wave-bar-4': 'wave4 1.1s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        wave1: {
          '0%, 100%': { transform: 'scaleY(0.3)' },
          '50%': { transform: 'scaleY(1)' },
        },
        wave2: {
          '0%, 100%': { transform: 'scaleY(0.6)' },
          '50%': { transform: 'scaleY(0.2)' },
        },
        wave3: {
          '0%, 100%': { transform: 'scaleY(0.2)' },
          '50%': { transform: 'scaleY(0.9)' },
        },
        wave4: {
          '0%, 100%': { transform: 'scaleY(0.5)' },
          '50%': { transform: 'scaleY(1)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
        }
      }
    },
  },
  plugins: [],
}
