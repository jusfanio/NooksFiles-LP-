import { ThemeOptions } from "@mui/material/styles";

const shared: Pick<ThemeOptions, "shape" | "typography"> = {
  shape: { borderRadius: 6 },
  typography: {
    fontFamily: '"Inter", "Helvetica", "Arial", sans-serif',
    h4: {
      fontSize: "1.125rem",
      fontWeight: 700,
      lineHeight: 1.4,
    },
    body2: {
      fontSize: "0.8125rem",
      lineHeight: 1.5,
    },
    caption: {
      fontSize: "0.75rem",
      lineHeight: 1.5,
    },
  },
};

export const lightTokens: ThemeOptions = {
  ...shared,
  palette: {
    mode: "light",
    primary: {
      main: "#7C3AED",
      contrastText: "#FFFFFF",
    },
    success: {
      main: "#16A34A",
    },
    text: {
      primary: "#1A1A2E",
      secondary: "#6B7280",
      disabled: "#9CA3AF",
    },
    background: {
      default: "#FFFFFF",
      paper: "#FFFFFF",
    },
    divider: "#EAEFF3",
    action: {
      hover: "rgba(0, 0, 0, 0.04)",
      selected: "rgba(124, 58, 237, 0.08)",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          borderRadius: 6,
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 6,
        },
      },
    },
  },
};

export const darkTokens: ThemeOptions = {
  ...shared,
  palette: {
    mode: "dark",
    primary: {
      main: "#A78BFA",
      contrastText: "#FFFFFF",
    },
    success: {
      main: "#22C55E",
    },
    text: {
      primary: "#F3F4F6",
      secondary: "#9CA3AF",
      disabled: "#6B7280",
    },
    background: {
      default: "#1A1A2E",
      paper: "#232340",
    },
    divider: "#374151",
    action: {
      hover: "rgba(255, 255, 255, 0.06)",
      selected: "rgba(167, 139, 250, 0.12)",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          borderRadius: 6,
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 6,
        },
      },
    },
  },
};
