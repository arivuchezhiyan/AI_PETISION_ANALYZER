/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Civic Luminary Design System
        primary: '#006565',
        'primary-container': '#008080',
        'on-primary': '#ffffff',
        'on-primary-container': '#e3fffe',
        'primary-fixed': '#93f2f2',
        'primary-fixed-dim': '#76d6d5',
        
        secondary: '#ab3500',
        'secondary-container': '#fe6a34',
        'on-secondary': '#ffffff',
        'on-secondary-container': '#5d1900',
        'secondary-fixed': '#ffdbd0',
        'secondary-fixed-dim': '#ffb59d',
        
        tertiary: '#8b4823',
        'tertiary-container': '#a96039',
        'on-tertiary': '#ffffff',
        'on-tertiary-container': '#fff9f7',
        'tertiary-fixed': '#ffdbcb',
        'tertiary-fixed-dim': '#ffb692',
        
        background: '#f8f9fa',
        surface: '#f8f9fa',
        'surface-bright': '#f8f9fa',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#f3f4f5',
        'surface-container': '#edeeef',
        'surface-container-high': '#e7e8e9',
        'surface-container-highest': '#e1e3e4',
        'surface-variant': '#e1e3e4',
        'surface-dim': '#d9dadb',
        'surface-tint': '#006a6a',
        
        'on-background': '#191c1d',
        'on-surface': '#191c1d',
        'on-surface-variant': '#3e4949',
        
        outline: '#6e7979',
        'outline-variant': '#bdc9c8',
        
        error: '#ba1a1a',
        'error-container': '#ffdad6',
        'on-error': '#ffffff',
        'on-error-container': '#93000a',
        
        'inverse-surface': '#2e3132',
        'inverse-primary': '#76d6d5',
        'inverse-on-surface': '#f0f1f2',
      },
      fontFamily: {
        'headline': ['Inter', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
        'label': ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'full': '0.75rem',
        'xl': '0.5rem',
        'lg': '0.25rem',
      },
      fontSize: {
        'xs': ['12px', { lineHeight: '16px' }],
        'sm': ['14px', { lineHeight: '20px' }],
        'base': ['16px', { lineHeight: '24px' }],
        'lg': ['18px', { lineHeight: '26px' }],
        'xl': ['20px', { lineHeight: '28px' }],
        '2xl': ['24px', { lineHeight: '32px' }],
        '3xl': ['28px', { lineHeight: '36px' }],
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        'md': '0 4px 6px -1px rgb(0 0 0 / 0.1)',
        'lg': '0 10px 15px -3px rgb(0 0 0 / 0.1)',
        'xl': '0 20px 25px -5px rgb(0 0 0 / 0.1)',
      },
      spacing: {
        'gutter': '1rem',
        'container': '100%',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
