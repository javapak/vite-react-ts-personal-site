import { Accordion, Button, createTheme, type CSSVariablesResolver } from '@mantine/core';

export const theme = createTheme({
  fontFamily: 'Saira, "Segoe UI", sans-serif',
  headings: { fontFamily: 'Michroma, Verdana, sans-serif', fontWeight: '400' },
  defaultRadius: 0,
  components: {
    Button: Button.extend({ classNames: { root: 'vh-btn' } }),
    Accordion: Accordion.extend({ classNames: { item: 'vh-cut' } }),
  },
});

// Point Mantine's own color tokens at the livery, so changing data-livery in
// index.html recolors every Mantine component as well.
const livery = {
  '--mantine-color-body': 'var(--vh-paper)',
  '--mantine-color-text': 'var(--vh-ink)',
  '--mantine-color-bright': 'var(--vh-ink)',
  '--mantine-color-anchor': 'var(--vh-ink)',
  '--mantine-color-dimmed': 'color-mix(in srgb, var(--vh-ink) 72%, var(--vh-paper))',
  '--mantine-color-default-border': 'color-mix(in srgb, var(--vh-ink) 28%, var(--vh-paper))',
  '--mantine-primary-color-filled': 'var(--vh-ink)',
};

export const cssVariablesResolver: CSSVariablesResolver = () => ({
  variables: {},
  light: livery,
  dark: livery,
});
