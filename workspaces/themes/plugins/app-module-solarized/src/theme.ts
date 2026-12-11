/*
 * Copyright 2026 The Backstage Authors
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import {
  createBaseThemeOptions,
  createUnifiedTheme,
  genPageTheme,
  palettes,
  shapes,
  UnifiedTheme,
} from '@backstage/theme';

/**
 * The Solarized color palette.
 *
 * @see https://ethanschoonover.com/solarized/
 */
export const solarizedColors = {
  base03: '#002b36',
  base02: '#073642',
  base01: '#586e75',
  base00: '#657b83',
  base0: '#839496',
  base1: '#93a1a1',
  base2: '#eee8d5',
  base3: '#fdf6e3',
  yellow: '#b58900',
  orange: '#cb4b16',
  red: '#dc322f',
  magenta: '#d33682',
  violet: '#6c71c4',
  blue: '#268bd2',
  cyan: '#2aa198',
  green: '#859900',
};

const c = solarizedColors;

/**
 * The roles of the base colors in the light and dark variants. Solarized uses
 * the same accent colors in both variants and swaps the base colors.
 */
const variants = {
  light: {
    background: c.base3,
    surface: c.base2,
    surfaceHover: '#e4ddc8',
    border: c.base1,
    emphasized: c.base01,
    text: c.base00,
    secondaryText: c.base1,
  },
  dark: {
    background: c.base03,
    surface: c.base02,
    surfaceHover: '#0e4553',
    border: c.base01,
    emphasized: c.base1,
    text: c.base0,
    secondaryText: c.base01,
  },
};

type Variant = keyof typeof variants;

function createSolarizedTheme(variant: Variant): UnifiedTheme {
  const v = variants[variant];
  const base = variant === 'light' ? palettes.light : palettes.dark;
  const pageTheme = (colors: string[], shape: string) =>
    genPageTheme({ colors, shape, options: { fontColor: c.base3 } });

  return createUnifiedTheme({
    ...createBaseThemeOptions({
      palette: {
        ...base,
        type: variant,
        mode: variant,
        background: { default: v.background, paper: v.surface },
        text: { primary: v.emphasized, secondary: v.text },
        primary: { main: c.blue },
        secondary: { main: c.magenta },
        error: { main: c.red },
        warning: { main: c.orange },
        info: { main: c.cyan },
        success: { main: c.green },
        link: c.blue,
        linkHover: c.violet,
        navigation: {
          ...base.navigation,
          // The sidebar uses the dark base colors in both variants, like the
          // default Backstage themes do.
          background: c.base03,
          indicator: c.yellow,
          color: c.base1,
          selectedColor: c.base3,
          navItem: { hoverBackground: c.base02 },
          submenu: { background: c.base02 },
        },
      },
    }),
    defaultPageTheme: 'home',
    pageTheme: {
      home: pageTheme([c.blue, c.cyan], shapes.wave),
      documentation: pageTheme([c.violet, c.blue], shapes.wave2),
      tool: pageTheme([c.magenta, c.violet], shapes.round),
      service: pageTheme([c.blue, c.violet], shapes.wave),
      website: pageTheme([c.cyan, c.green], shapes.wave),
      library: pageTheme([c.yellow, c.orange], shapes.wave),
      other: pageTheme([c.base01, c.base00], shapes.wave),
      app: pageTheme([c.orange, c.red], shapes.wave),
      apis: pageTheme([c.green, c.cyan], shapes.wave2),
    },
  });
}

/**
 * A light Backstage theme based on the Solarized color palette.
 */
export const solarizedLightTheme = createSolarizedTheme('light');

/**
 * A dark Backstage theme based on the Solarized color palette.
 */
export const solarizedDarkTheme = createSolarizedTheme('dark');

function createBuiStyles(themeName: string, variant: Variant) {
  const v = variants[variant];
  return `
body[data-theme-name='${themeName}'] {
  --bui-ring: ${c.blue};
  --bui-scrollbar: ${v.background};
  --bui-scrollbar-thumb: ${v.border};

  --bui-bg-app: ${v.background};
  --bui-bg-neutral-1: ${v.surface};
  --bui-bg-neutral-2: ${v.surfaceHover};
  --bui-bg-neutral-3: ${v.surfaceHover};
  --bui-bg-neutral-4: ${v.border};

  --bui-fg-primary: ${v.emphasized};
  --bui-fg-secondary: ${v.text};
  --bui-fg-disabled: ${v.secondaryText};
  --bui-fg-positive: ${c.green};
  --bui-fg-negative: ${c.red};
  --bui-fg-warning: ${c.orange};
  --bui-fg-announcement: ${c.blue};

  --bui-border-1: ${v.border};
  --bui-border-2: ${v.surfaceHover};

  --bui-accent-bg: ${c.blue};
  --bui-accent-bg-hover: ${c.violet};
  --bui-accent-bg-disabled: ${v.border};
  --bui-accent-fg: ${c.base3};
  --bui-accent-fg-disabled: ${v.surface};
}
`;
}

/**
 * Overrides for the Backstage UI (BUI) color variables. They apply whenever
 * a Solarized theme is active, which sets `data-theme-name` on the document
 * body.
 */
export const solarizedBuiStyles =
  createBuiStyles('solarized-light', 'light') +
  createBuiStyles('solarized-dark', 'dark');
