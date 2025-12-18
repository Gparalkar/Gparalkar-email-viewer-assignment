import React from 'react';
import { createRoot } from 'react-dom/client';


import { ThemeProvider } from "@mui/material/styles";
import theme from "./theme";
import "./global.css";


import App from './App';


const root = createRoot(document.getElementById('root'));

root.render(
  <ThemeProvider theme={theme}>
    <App />
  </ThemeProvider>
);