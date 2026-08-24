export const NOVVO_THEME = {
  primary: '#0D3E51',
  surface: '#CFD3D5',
  accent: '#FFC643',
  secondary: '#84B3BA',
  muted: '#2A5465',
  danger: '#A8241D',
} as const;

export const NOVVO_CSS_VARIABLES = {
  '--novvo-primary': NOVVO_THEME.primary,
  '--novvo-surface': NOVVO_THEME.surface,
  '--novvo-accent': NOVVO_THEME.accent,
  '--novvo-secondary': NOVVO_THEME.secondary,
  '--novvo-muted': NOVVO_THEME.muted,
  '--novvo-danger': NOVVO_THEME.danger,
  '--novvo-primary-foreground': NOVVO_THEME.surface,
  '--novvo-secondary-foreground': NOVVO_THEME.primary,
  '--novvo-accent-foreground': NOVVO_THEME.primary,
  '--novvo-danger-foreground': NOVVO_THEME.surface,
  '--novvo-border': 'color-mix(in srgb, var(--novvo-muted) 24%, var(--novvo-surface))',
  '--novvo-shadow-sm': '0 4px 12px color-mix(in srgb, var(--novvo-primary) 10%, transparent)',
  '--novvo-shadow-md': '0 12px 28px color-mix(in srgb, var(--novvo-primary) 16%, transparent)',
  '--novvo-surface-soft': 'color-mix(in srgb, var(--novvo-surface) 76%, white)',
  '--novvo-primary-soft': 'color-mix(in srgb, var(--novvo-primary) 10%, var(--novvo-surface))',
  '--novvo-secondary-soft': 'color-mix(in srgb, var(--novvo-secondary) 24%, var(--novvo-surface))',
  '--novvo-accent-soft': 'color-mix(in srgb, var(--novvo-accent) 26%, var(--novvo-surface))',
  '--novvo-primary-deep': 'color-mix(in srgb, var(--novvo-primary) 88%, black)',
  '--background': '195 6% 82%',
  '--foreground': '197 72% 18%',
  '--border': '197 41% 28%',
  '--input': '197 41% 28%',
  '--ring': '188 28% 62%',
  '--card': '195 6% 90%',
  '--card-foreground': '197 72% 18%',
  '--card-border': '197 41% 28%',
  '--popover': '195 6% 90%',
  '--popover-foreground': '197 72% 18%',
  '--popover-border': '197 41% 28%',
  '--primary': '197 72% 18%',
  '--primary-foreground': '195 6% 82%',
  '--secondary': '188 28% 62%',
  '--secondary-foreground': '197 72% 18%',
  '--muted': '195 6% 76%',
  '--muted-foreground': '197 41% 28%',
  '--accent': '43 100% 63%',
  '--accent-foreground': '197 72% 18%',
  '--destructive': '3 71% 39%',
  '--destructive-foreground': '195 6% 82%',
  '--sidebar': '197 72% 18%',
  '--sidebar-foreground': '195 6% 82%',
  '--sidebar-border': '197 41% 28%',
} as const;

export function applyNovvoTheme() {
  Object.entries(NOVVO_CSS_VARIABLES).forEach(([name, value]) => {
    document.documentElement.style.setProperty(name, value);
  });
}