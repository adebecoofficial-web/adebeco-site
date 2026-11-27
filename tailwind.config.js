module.exports = {
  content: ['./public/**/*.html','./admin/**/*.html'],
      theme: {
        extend: {
          colors: {
            brand: {
              blue: '#2d6da9',
              dark: '#0e1a25',
              light: '#f4f7fa',
              accent: '#1f5382',
              slate: '#ebedf0'
            }
          },
          fontFamily: {
            display: ['"Arima"', '"Roboto Condensed"', 'sans-serif'],
            sans: ['"Inter"', 'sans-serif'],
            condensed: ['"Roboto Condensed"', 'sans-serif']
          }
        }
      }
    };
