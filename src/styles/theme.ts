// A centralized theme system for consistent styling across the app
export const theme = {
  colors: {
    // Base colors - Pure black theme
    background: {
      primary: '#000000',      // Pure black
      secondary: '#0A0A0A',    // Very dark grey
      tertiary: '#141414',     // Dark grey
      quaternary: '#1C1C1C',   // Lighter dark grey
      surface: '#262626'       // Surface grey
    },
    text: {
      primary: '#FFFFFF',      // Pure white
      secondary: '#E0E0E0',    // Light grey
      tertiary: '#B0B0B0',     // Medium grey
      quaternary: '#808080',   // Dark grey
      disabled: '#505050'      // Very dark grey
    },
    // Brand colors - Dark red theme
    brand: {
      primary: '#8B0000',      // Dark red
      primaryLight: '#A52A2A', // Brown red
      primaryDark: '#660000',  // Very dark red
      secondary: '#4D0000',    // Darker red
      secondaryLight: '#800000', // Maroon
      secondaryDark: '#330000', // Almost black red
      accent: '#DC143C',       // Crimson accent
      accentLight: '#FF6B6B'   // Light red accent
    },
    // Rarity colors with multiple shades
    rarity: {
      common: {
        base: '#424242',
        light: '#616161',
        dark: '#212121',
        gradient: 'linear-gradient(135deg, #424242, #212121)',
        glow: '0 0 8px rgba(66, 66, 66, 0.5)'
      },
      uncommon: {
        base: '#2E7D32',
        light: '#4CAF50',
        dark: '#1B5E20',
        gradient: 'linear-gradient(135deg, #2E7D32, #1B5E20)',
        glow: '0 0 8px rgba(46, 125, 50, 0.5)'
      },
      rare: {
        base: '#1565C0',
        light: '#1976D2',
        dark: '#0D47A1',
        gradient: 'linear-gradient(135deg, #1565C0, #0D47A1)',
        glow: '0 0 8px rgba(21, 101, 192, 0.5)'
      },
      epic: {
        base: '#6A1B9A',
        light: '#8E24AA',
        dark: '#4A148C',
        gradient: 'linear-gradient(135deg, #6A1B9A, #4A148C)',
        glow: '0 0 10px rgba(106, 27, 154, 0.6)'
      },
      legendary: {
        base: '#E65100',
        light: '#FF9800',
        dark: '#BF360C',
        gradient: 'linear-gradient(135deg, #E65100, #BF360C)',
        glow: '0 0 12px rgba(230, 81, 0, 0.7)'
      }
    },
    // UI element colors - Dark red theme
    ui: {
      success: '#2E7D32',      // Darker green
      warning: '#E65100',      // Dark orange
      error: '#8B0000',        // Dark red (matches brand)
      info: '#1565C0'          // Dark blue
    }
  },
  // Consistent spacing system
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px'
  },
  // Border radius
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    xxl: '24px',
    full: '9999px'
  },
  // Shadows
  shadows: {
    sm: '0 2px 4px rgba(0, 0, 0, 0.1)',
    md: '0 4px 8px rgba(0, 0, 0, 0.12)',
    lg: '0 8px 16px rgba(0, 0, 0, 0.14)',
    xl: '0 12px 24px rgba(0, 0, 0, 0.16)',
    glow: (color: string, intensity = 0.5) => `0 0 10px rgba(${color}, ${intensity})`
  },
  // Animation durations
  animation: {
    fast: '0.15s',
    normal: '0.3s',
    slow: '0.5s'
  },
  // Typography - using Poppins for headings and Inter for body
  typography: {
    fontFamily: {
      heading: "'Poppins', sans-serif",
      body: "'Inter', sans-serif"
    },
    fontWeight: {
      regular: 400,
      medium: 500,
      semiBold: 600,
      bold: 700
    },
    fontSize: {
      xs: '0.75rem',
      // 12px
      sm: '0.875rem',
      // 14px
      md: '1rem',
      // 16px
      lg: '1.25rem',
      // 20px
      xl: '1.5rem',
      // 24px
      xxl: '2rem',
      // 32px
      xxxl: '2.5rem' // 40px
    }
  },
  // Z-index scale for consistent layering
  zIndex: {
    background: 0,
    default: 1,
    above: 10,
    modal: 100,
    tooltip: 500,
    toast: 1000
  }
};
// Helper function to get rarity color with fallback
export const getRarityColor = (rarity: string, type: 'base' | 'light' | 'dark' | 'gradient' | 'glow' = 'base') => {
  const rarityKey = rarity as keyof typeof theme.colors.rarity;
  return theme.colors.rarity[rarityKey]?.[type] || theme.colors.rarity.common[type];
};
// Helper function to get rarity gradient
export const getRarityGradient = (rarity: string) => {
  return getRarityColor(rarity, 'gradient');
};
// Helper function for responsive font sizing
export const responsiveFontSize = (size: keyof typeof theme.typography.fontSize, scale = 1) => {
  const baseSize = theme.typography.fontSize[size];
  return `calc(${baseSize} * ${scale})`;
};
export default theme;
