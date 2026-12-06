export interface ThemeConfig {
  colorScheme: "dark" | "light";
  bgBase: string;
  surface: string;
  surfaceHover: string;
  surfaceElevated: string;
  accent: string;
  accentHover: string;
  accentText: string;
  textPrimary: string;
  textMuted: string;
  badgeSuccess: string;
  borderSubtle: string;
}

export const themeConfig: ThemeConfig = {
  colorScheme: "dark",
  bgBase: "#080C14",
  surface: "#0F1624",
  surfaceHover: "#172136",
  surfaceElevated: "#1E293B",
  accent: "#D4AF37",
  accentHover: "#B89328",
  accentText: "#080C14",
  textPrimary: "#F8FAFC",
  textMuted: "#94A3B8",
  badgeSuccess: "#93C5FD",
  borderSubtle: "rgba(255,255,255,0.10)",
};

export function getThemeCssVars(): Record<string, string> {
  return {
    "--theme-bg": themeConfig.bgBase,
    "--theme-surface": themeConfig.surface,
    "--theme-surface-hover": themeConfig.surfaceHover,
    "--theme-surface-elevated": themeConfig.surfaceElevated,
    "--theme-accent": themeConfig.accent,
    "--theme-accent-hover": themeConfig.accentHover,
    "--theme-accent-text": themeConfig.accentText,
    "--theme-text": themeConfig.textPrimary,
    "--theme-muted": themeConfig.textMuted,
    "--theme-badge": themeConfig.badgeSuccess,
    "--theme-border": themeConfig.borderSubtle,
  };
}
