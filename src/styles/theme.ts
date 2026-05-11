import { createGlobalStyle } from "styled-components";

export const theme = {
  colors: {
    bg: "#0f0e0c",
    surface: "#1a1815",
    surfaceHigh: "#242220",
    border: "#2e2c29",
    accent: "#e8a045",
    accentDim: "#b07830",
    text: "#f0ebe4",
    textMuted: "#8a8278",
    danger: "#c0392b",
    success: "#27ae60",
  },
  fonts: {
    display: "'Playfair Display', Georgia, serif",
    body: "'DM Sans', system-ui, sans-serif",
    mono: "'JetBrains Mono', monospace",
  },
  radii: {
    sm: "6px",
    md: "12px",
    lg: "20px",
    full: "9999px",
  },
  shadow: {
    card: "0 4px 24px rgba(0,0,0,0.5)",
    glow: "0 0 20px rgba(232,160,69,0.15)",
  },
};

export type Theme = typeof theme;

export const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: ${({ theme }) => theme.colors.bg};
    color: ${({ theme }) => theme.colors.text};
    font-family: ${({ theme }) => theme.fonts.body};
    font-size: 15px;
    line-height: 1.6;
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
  }

  a { color: inherit; text-decoration: none; }

  img { display: block; max-width: 100%; }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: ${({ theme }) => theme.colors.bg}; }
  ::-webkit-scrollbar-thumb { background: ${({ theme }) => theme.colors.border}; border-radius: 3px; }
`;

declare module "styled-components" {
  export interface DefaultTheme extends Theme {}
}
