/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        canvas: '#FFFFFF',
        surface: '#F3F3F3',
        surfaceHover: '#EAEAEA',
        subtle: '#F7F7F7',
        ink: '#141414',
        inkSoft: '#707070',
        inkFaint: '#ADADAD',
        hairline: '#E5E5E5',
        hairlineSoft: '#F0F0F0',
        electric: '#0066FF',
        electricHover: '#0052CC',
      },
      borderRadius: {
        squircle: '20px',
        panel: '24px',
      },
      boxShadow: {
        nav: '0 2px 12px rgba(0, 0, 0, 0.04)',
        float: '0 12px 40px rgba(0, 0, 0, 0.08)',
        drawer: '-12px 0 40px rgba(0, 0, 0, 0.08)',
        card: '0 1px 2px rgba(0, 0, 0, 0.03)',
      },
    },
  },
  plugins: [],
};
