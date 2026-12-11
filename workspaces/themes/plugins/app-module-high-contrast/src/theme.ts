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
 * The colors of the high contrast themes. All text colors have a contrast
 * ratio of at least 7:1 against the background, the WCAG AAA level.
 */
export const highContrastColors = {
  light: {
    background: '#ffffff',
    surface: '#ffffff',
    surfaceHover: '#e6e6e6',
    border: '#000000',
    text: '#000000',
    secondaryText: '#1a1a1a',
    disabledText: '#4d4d4d',
    accent: '#0000cc',
    accentHover: '#000080',
    accentText: '#ffffff',
    focus: '#0000cc',
    error: '#b00000',
    warning: '#7a4100',
    success: '#005c17',
    info: '#004d73',
  },
  dark: {
    background: '#000000',
    surface: '#000000',
    surfaceHover: '#262626',
    border: '#ffffff',
    text: '#ffffff',
    secondaryText: '#e6e6e6',
    disabledText: '#b3b3b3',
    accent: '#ffff00',
    accentHover: '#ffffa6',
    accentText: '#000000',
    focus: '#ffff00',
    error: '#ff8080',
    warning: '#ffb84d',
    success: '#5cff8a',
    info: '#7fdbff',
  },
};

type Variant = keyof typeof highContrastColors;

/**
 * The width of the indicator for the selected sidebar item, in pixels. The
 * default Backstage themes use 3 pixels.
 */
const selectedIndicatorWidth = 6;

function createHighContrastTheme(variant: Variant): UnifiedTheme {
  const c = highContrastColors[variant];
  const base = variant === 'light' ? palettes.light : palettes.dark;
  // Page headers use a plain background, so that their text keeps the full
  // contrast.
  const pageTheme = genPageTheme({
    colors: [c.background, c.background],
    shape: shapes.wave,
    options: { fontColor: c.text },
  });

  return createUnifiedTheme({
    ...createBaseThemeOptions({
      palette: {
        ...base,
        type: variant,
        mode: variant,
        background: { default: c.background, paper: c.surface },
        text: {
          primary: c.text,
          secondary: c.secondaryText,
          disabled: c.disabledText,
        },
        // Disabled elements stay readable, they are only slightly dimmed.
        action: { disabledOpacity: 0.7 },
        divider: c.border,
        primary: { main: c.accent, contrastText: c.accentText },
        secondary: { main: c.accent, contrastText: c.accentText },
        error: { main: c.error },
        warning: { main: c.warning },
        info: { main: c.info },
        success: { main: c.success },
        link: c.accent,
        linkHover: c.accentHover,
        textSubtle: c.secondaryText,
        border: c.border,
        navigation: {
          ...base.navigation,
          background: c.background,
          indicator: c.accent,
          color: c.text,
          selectedColor: c.accent,
          navItem: { hoverBackground: c.surfaceHover },
          submenu: { background: c.background },
        },
      },
    }),
    components: {
      // The sidebar has the same background as the page content, so a border
      // separates the two.
      BackstageSidebar: {
        styleOverrides: {
          drawer: { borderRight: `1px solid ${c.border}` },
        },
      },
      // A wider indicator for the selected sidebar item. The icon and the
      // collapsed item are moved by the same width, so they stay aligned.
      BackstageSidebarItem: {
        styleOverrides: {
          selected: {
            '&$root': { borderLeftWidth: selectedIndicatorWidth },
            '& $closedItemIcon': { paddingRight: selectedIndicatorWidth },
            '& $iconContainer': { marginLeft: -selectedIndicatorWidth },
          },
        },
      },
    },
    defaultPageTheme: 'home',
    pageTheme: {
      home: pageTheme,
      documentation: pageTheme,
      tool: pageTheme,
      service: pageTheme,
      website: pageTheme,
      library: pageTheme,
      other: pageTheme,
      app: pageTheme,
      apis: pageTheme,
    },
  });
}

/**
 * A light Backstage theme with high contrast.
 */
export const highContrastLightTheme = createHighContrastTheme('light');

/**
 * A dark Backstage theme with high contrast.
 */
export const highContrastDarkTheme = createHighContrastTheme('dark');

function createStyles(themeName: string, variant: Variant) {
  const c = highContrastColors[variant];
  const scope = `body[data-theme-name='${themeName}']`;
  return `
${scope} {
  --bui-ring: ${c.focus};
  --bui-scrollbar: ${c.background};
  --bui-scrollbar-thumb: ${c.text};

  --bui-bg-app: ${c.background};
  --bui-bg-neutral-1: ${c.surface};
  --bui-bg-neutral-2: ${c.surfaceHover};
  --bui-bg-neutral-3: ${c.surfaceHover};
  --bui-bg-neutral-4: ${c.surfaceHover};

  --bui-fg-primary: ${c.text};
  --bui-fg-secondary: ${c.secondaryText};
  --bui-fg-disabled: ${c.disabledText};
  --bui-fg-positive: ${c.success};
  --bui-fg-negative: ${c.error};
  --bui-fg-warning: ${c.warning};
  --bui-fg-announcement: ${c.info};

  --bui-border-1: ${c.border};
  --bui-border-2: ${c.border};

  --bui-accent-bg: ${c.accent};
  --bui-accent-bg-hover: ${c.accentHover};
  --bui-accent-bg-disabled: ${c.disabledText};
  --bui-accent-fg: ${c.accentText};
  --bui-accent-fg-disabled: ${c.background};
}

/* Clearly visible keyboard focus. */
${scope} :focus-visible {
  outline: 3px solid ${c.focus} !important;
  outline-offset: 2px;
}

/* Cards are outlined instead of relying on subtle shadows. */
${scope} .MuiPaper-root {
  box-shadow: 0 0 0 1px ${c.border};
}

/* Links outside of the sidebar are underlined, not only colored. */
${scope} a:not(nav a) {
  text-decoration: underline;
}
`;
}

/**
 * Styles for Backstage UI (BUI) components and a few accessibility
 * improvements. They apply whenever a high contrast theme is active, which
 * sets `data-theme-name` on the document body.
 */
export const highContrastStyles =
  createStyles('high-contrast-light', 'light') +
  createStyles('high-contrast-dark', 'dark');
