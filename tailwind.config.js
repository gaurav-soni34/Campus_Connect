// /** @type {import('tailwindcss').Config} */
// export default {
//   darkMode: 'class',
//   content: ['./index.html', './src/**/*.{ts,tsx}'],
//   theme: {
//     extend: {
//       colors: {
//         brand: {
//           DEFAULT: '#2563eb',
//           dark: '#1d4ed8',
//         },
//         surface: {
//           DEFAULT: '#0f172a',
//           light: '#f8fafc',
//         },
//         light: '#f0f6fb',
//         blue: {
//           50: '#f0f7ff',
//           100: '#dbeefe',
//           200: '#b8dcfd',
//           300: '#8fc2fb',
//           400: '#63a7f7',
//           500: '#3b82f6',
//           600: '#2768dc',
//           700: '#204fb1',
//           800: '#1c3f8b',
//           900: '#182f66',
//         },
//         emerald: {
//           50: '#ecfdf5',
//           100: '#d1fae5',
//           200: '#a7f3d0',
//           300: '#6ee7b7',
//           400: '#34d399',
//           500: '#10b981',
//           600: '#059669',
//           700: '#047857',
//           800: '#065f46',
//           900: '#064e3b',
//         },
//         teal: {
//           50: '#ecfeff',
//           100: '#cffafe',
//           200: '#a5f3fc',
//           300: '#67e8f9',
//           400: '#22d3ee',
//           500: '#14b8a6',
//           600: '#0d9488',
//           700: '#0f766e',
//           800: '#115e59',
//           900: '#134e4a',
//         },
//         yellow: {
//           50: '#fffbeb',
//           100: '#fef3c7',
//           200: '#fde68a',
//           300: '#fcd34d',
//           400: '#fbbf24',
//           500: '#f59e0b',
//           600: '#d97706',
//           700: '#b45309',
//           800: '#92400e',
//           900: '#78350f',
//         },
//         gray: {
//           50: '#f7f9fb',
//           100: '#eef2f7',
//           200: '#d9e1eb',
//           300: '#c2cddd',
//           400: '#97a4ba',
//           500: '#6b7790',
//           600: '#546079',
//           700: '#404a60',
//           800: '#2b3242',
//           900: '#171a23',
//         },
//       },
//       boxShadow: {
//         community:
//           '0 20px 50px -20px rgba(59, 130, 246, 0.35), 0 25px 60px -30px rgba(16, 185, 129, 0.45)',
//         'community-soft': '0 12px 30px -18px rgba(15, 23, 42, 0.25)',
//       },
//       fontFamily: {
//         sans: ['Inter', 'system-ui', 'sans-serif'],
//       },
//     },
//   },
//   plugins: [],
// }
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#2563eb',
          dark: '#1d4ed8',
        },
        surface: {
          DEFAULT: '#0f172a',
          light: '#f8fafc',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
