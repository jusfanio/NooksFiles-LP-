import { createTheme, Theme } from "@mui/material/styles";
import { lightTokens, darkTokens } from "./tokens";

export const lightTheme: Theme = createTheme(lightTokens);
export const darkTheme: Theme = createTheme(darkTokens);
