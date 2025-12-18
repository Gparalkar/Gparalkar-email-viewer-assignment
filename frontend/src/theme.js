import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    background: {
      default: "#f5f7fa",
      paper: "#ffffff",
    },
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#0288d1",
    },
    text: {
      primary: "#1a1a1a",
      secondary: "#5f6368",
    },
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', sans-serif",
    h5: {
      fontWeight: 600,
    },
    body1: {
      fontSize: "0.95rem",
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          padding: "1.2rem",
          boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 8,
          padding: "8px 18px"
        }
      }
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: "10px",
          marginBottom: "6px",
          "&.Mui-selected": {
            backgroundColor: "#e3f2fd !important"
          }
        }
      }
    }
  }
});

export default theme;
