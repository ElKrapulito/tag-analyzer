import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './state/store';
import GrantsPage from './pages/grants/index';
import CreateGrantPage from './pages/grants/create';
import { MainLayout } from './layout/MainLayout';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';

const theme = createTheme({

  palette: {
    mode: 'dark',
    primary: {
      main: '#ff1744', // Vibrant Red
    },
    secondary: {
      main: '#d50000',
    },
    background: {
      default: '#000000', // Pure Black
      paper: '#121212',   // Slightly lighter for cards/forms
    },
    text: {
      primary: '#ffffff',
      secondary: '#b0b0b0',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h5: {
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          padding: '10px 24px',
        },
        containedPrimary: {
          '&:hover': {
            backgroundColor: '#d50000',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backgroundColor: '#121212',
          border: '1px solid #333333',
          transition: 'transform 0.2s ease-in-out, border-color 0.2s',
          '&:hover': {
            borderColor: '#ff1744',
            transform: 'translateY(-4px)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '& fieldset': {
              borderColor: '#333333',
            },
            '&:hover fieldset': {
              borderColor: '#666666',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#ff1744',
            },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
        },
        outlinedPrimary: {
          borderColor: '#ff1744',
          color: '#ff1744',
          '&:hover': {
            backgroundColor: 'rgba(255, 23, 68, 0.08)',
          },
        },
      },
    },
  },
});


function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <MainLayout>
            <Routes>
              <Route path="/" element={<Navigate to="/grants" replace />} />
              <Route path="/grants" element={<GrantsPage />} />
              <Route path="/grants/create" element={<CreateGrantPage />} />
            </Routes>
          </MainLayout>
        </Router>

      </ThemeProvider>
    </Provider>
  );
}

export default App;
