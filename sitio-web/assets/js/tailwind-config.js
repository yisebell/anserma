// Configuración compartida de Tailwind CSS — Paleta Autóctona de Anserma ("La Abuela de Caldas")
tailwind.config = {
  theme: {
    extend: {
      colors: {
        pergamino: {
          50: '#FDFBF7',
          100: '#FAF5EB',
          200: '#F2E7D3',
          300: '#E5D3B3',
          400: '#D4B98C'
        },
        cafetal: {
          50: '#ECF7F1',
          100: '#D2EDE0',
          200: '#A4DBC1',
          300: '#6BC29C',
          400: '#3CA37A',
          500: '#247D5B',
          600: '#1B6348',
          700: '#164E3A',
          800: '#123D2E',
          900: '#0C2B20'
        },
        oro: {
          50: '#FDF9EC',
          100: '#FAF0CD',
          200: '#F4DF95',
          300: '#ECC95C',
          400: '#DFB036',
          500: '#C88D22',
          600: '#A66F18',
          700: '#825314',
          800: '#654014',
          900: '#4D3112'
        },
        arcilla: {
          50: '#FDF3F0',
          100: '#FBE3DC',
          200: '#F5C4B6',
          300: '#EC9B85',
          400: '#DF7154',
          500: '#C55236',
          600: '#A53F28',
          700: '#863220',
          800: '#6C291C',
          900: '#572219'
        },
        tinta: {
          50: '#F6F2EE',
          100: '#E8DFD6',
          200: '#D0BFB0',
          300: '#B29984',
          400: '#92745C',
          500: '#745741',
          600: '#5C4230',
          700: '#453022',
          800: '#312117',
          900: '#22160F'
        },
        niebla: {
          50: '#F2F6F8',
          100: '#DFEAEE',
          200: '#BFD4DC',
          300: '#94B6C4',
          400: '#6793A6',
          500: '#4A7589',
          600: '#3A5E70',
          700: '#2E4B5B',
          800: '#253D4B',
          900: '#1D303B'
        }
      },
      fontFamily: {
        serif: ['"Fraunces"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      boxShadow: {
        editorial: '0 12px 32px -12px rgba(34, 22, 15, 0.14), 0 4px 10px -4px rgba(34, 22, 15, 0.06)',
        gold: '0 10px 28px -8px rgba(200, 141, 34, 0.30)',
        card: '0 6px 20px -6px rgba(22, 78, 58, 0.12)'
      },
      backgroundImage: {
        'trama-umbra': "radial-gradient(circle at 1px 1px, rgba(200,141,34,0.12) 1px, transparent 0)"
      }
    }
  }
};
