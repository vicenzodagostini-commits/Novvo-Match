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
} as const;