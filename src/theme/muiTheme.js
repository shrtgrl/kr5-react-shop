import { createTheme } from '@mui/material/styles';

// Тема HeartBeat: тёмно-синий + оранжевый, тёплый фон
export const muiTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#283845',
      contrastText: '#ffa649'
    },
    secondary: {
      main: '#ffa649',
      dark: '#f08c1f',
      contrastText: '#283845'
    },
    success: {
      main: '#2e7d32'
    },
    warning: {
      main: '#d97706'
    },
    error: {
      main: '#b3261e'
    },
    background: {
      default: '#fff6ec',
      paper: '#fffdf9'
    },
    text: {
      primary: '#283845',
      secondary: '#5d6b78'
    },
    divider: '#ebd3b8'
  },
  shape: {
    borderRadius: 12
  },
  typography: {
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Arial, sans-serif',
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 }
  },
  components: {
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: { border: '1px solid #ebd3b8' }
      }
    },
    MuiPaper: {
      defaultProps: { elevation: 0 }
    },
    MuiButton: {
      defaultProps: { disableElevation: true }
    }
  }
});
