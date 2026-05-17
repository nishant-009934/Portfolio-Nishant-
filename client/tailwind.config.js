import typography from '@tailwindcss/typography';

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      colors: {
        ink: '#08090d',
        panel: '#11131a',
        line: '#262938',
        cyan: '#5eead4',
        coral: '#fb7185'
      }
    }
  },
  plugins: [typography]
};
