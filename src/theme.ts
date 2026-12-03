import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: {
      light: "#B3BCB7",
      main: "#738279",
      dark: "#3D0C02",
    },
    secondary: {
      light: "#D798BA",
      main: "#C05D92",
      dark: "#B0457E",
    },
    background: {
      default: "#F5E0EA",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#3D0C02",
    },
  },
  typography: {
    fontFamily: '"Nunito Variable", Nunito, sans-serif',
    button: {
      fontWeight: 700,
      textTransform: "none",
    },
  },
  shape: {
    borderRadius: 12,
  },
});
