module.exports = {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(0, 0%, 90%)",
        input: "hsl(0, 0%, 90%)",
        ring: "hsl(15, 60%, 45%)",
        background: "hsl(0, 0%, 100%)",
        foreground: "hsl(210, 25%, 15%)",
        primary: {
          DEFAULT: "hsl(15, 60%, 45%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        secondary: {
          DEFAULT: "hsl(15, 55%, 35%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        tertiary: {
          DEFAULT: "hsl(210, 50%, 20%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        neutral: {
          DEFAULT: "hsl(36, 23%, 92%)",
          foreground: "hsl(210, 25%, 15%)",
        },
        destructive: {
          DEFAULT: "hsl(0, 84%, 60%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        success: {
          DEFAULT: "hsl(145, 45%, 35%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        warning: {
          DEFAULT: "hsl(45, 90%, 45%)",
          foreground: "hsl(210, 25%, 15%)",
        },
        muted: {
          DEFAULT: "hsl(0, 0%, 95%)",
          foreground: "hsl(0, 0%, 38%)",
        },
        accent: {
          DEFAULT: "hsl(36, 23%, 92%)",
          foreground: "hsl(210, 25%, 15%)",
        },
        popover: {
          DEFAULT: "hsl(0, 0%, 100%)",
          foreground: "hsl(210, 25%, 15%)",
        },
        card: {
          DEFAULT: "hsl(0, 0%, 100%)",
          foreground: "hsl(210, 25%, 15%)",
        },
        gray: {
          50: "hsl(0, 0%, 98%)",
          100: "hsl(0, 0%, 95%)",
          200: "hsl(0, 0%, 90%)",
          300: "hsl(0, 0%, 80%)",
          400: "hsl(0, 0%, 65%)",
          500: "hsl(0, 0%, 50%)",
          600: "hsl(0, 0%, 38%)",
          700: "hsl(0, 0%, 26%)",
          800: "hsl(0, 0%, 15%)",
          900: "hsl(0, 0%, 7%)",
        },
      },
      fontFamily: {
        sans: ['"Open Sans"', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      spacing: {
        '4': '1rem',
        '8': '2rem',
        '12': '3rem',
        '16': '4rem',
        '24': '6rem',
        '32': '8rem',
        '48': '12rem',
        '64': '16rem',
      },
      borderRadius: {
        lg: "0.5rem",
        md: "0.5rem",
        sm: "0.5rem",
      },
      backgroundImage: {
        'gradient-1': 'linear-gradient(135deg, hsl(15, 60%, 45%) 0%, hsl(15, 65%, 55%) 100%)',
        'gradient-2': 'linear-gradient(180deg, hsl(36, 23%, 92%) 0%, hsl(0, 0%, 98%) 100%)',
        'button-border-gradient': 'linear-gradient(90deg, hsl(15, 60%, 45%) 0%, hsl(15, 70%, 55%) 100%)',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
