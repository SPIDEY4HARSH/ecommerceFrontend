import React from 'react';
import Chat from './components/Chat';
import { Provider } from 'react-redux';
import store from './redux/store';

import { CssBaseline, Container, Typography, Box } from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// Optional: create a custom MUI theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2', // Deep blue
    },
    background: {
      default: '#f5f7fa',
    },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
  },
});

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Container maxWidth="md">
          <Box sx={{ py: 4, textAlign: 'center' }}>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Chat with Assistant 🤖
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              Ask anything or get product recommendations!
            </Typography>
          </Box>
          <Chat />
        </Container>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
