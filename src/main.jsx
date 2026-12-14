import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import './index.css';
import App from './App.jsx';
import { muiTheme } from './theme/muiTheme';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* basename — корень сайта (нужен для GitHub Pages) */}
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      {/* ThemeProvider передаёт тему всем компонентам MUI */}
      <ThemeProvider theme={muiTheme}>
        {/* CssBaseline — базовый сброс стилей браузера */}
        <CssBaseline />
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
