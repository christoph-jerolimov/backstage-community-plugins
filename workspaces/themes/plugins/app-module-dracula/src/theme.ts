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
} from '@backstage/theme';

/**
 * The Dracula color palette.
 *
 * @see https://draculatheme.com/contribute#color-palette
 */
export const draculaColors = {
  background: '#282a36',
  currentLine: '#44475a',
  foreground: '#f8f8f2',
  comment: '#6272a4',
  cyan: '#8be9fd',
  green: '#50fa7b',
  orange: '#ffb86c',
  pink: '#ff79c6',
  purple: '#bd93f9',
  red: '#ff5555',
  yellow: '#f1fa8c',
  darker: '#21222c',
};

const c = draculaColors;

const pageTheme = (colors: string[], shape: string) =>
  genPageTheme({ colors, shape, options: { fontColor: c.foreground } });

/**
 * A Backstage theme based on the Dracula color palette.
 */
export const draculaTheme = createUnifiedTheme({
  ...createBaseThemeOptions({
    palette: {
      ...palettes.dark,
      type: 'dark',
      mode: 'dark',
      background: {
        default: c.background,
        paper: c.currentLine,
      },
      text: {
        primary: c.foreground,
        secondary: c.comment,
      },
      primary: { main: c.purple },
      secondary: { main: c.pink },
      error: { main: c.red },
      warning: { main: c.orange },
      info: { main: c.cyan },
      success: { main: c.green },
      link: c.cyan,
      linkHover: c.pink,
      navigation: {
        ...palettes.dark.navigation,
        background: c.darker,
        indicator: c.purple,
        color: c.foreground,
        selectedColor: c.purple,
        navItem: { hoverBackground: c.currentLine },
      },
    },
  }),
  defaultPageTheme: 'home',
  pageTheme: {
    home: pageTheme([c.purple, c.pink], shapes.wave),
    documentation: pageTheme([c.cyan, c.purple], shapes.wave2),
    tool: pageTheme([c.pink, c.orange], shapes.round),
    service: pageTheme([c.purple, c.cyan], shapes.wave),
    website: pageTheme([c.green, c.cyan], shapes.wave),
    library: pageTheme([c.orange, c.yellow], shapes.wave),
    other: pageTheme([c.comment, c.purple], shapes.wave),
    app: pageTheme([c.pink, c.purple], shapes.wave),
    apis: pageTheme([c.cyan, c.green], shapes.wave2),
  },
});

/**
 * Overrides for the Backstage UI (BUI) color variables. They apply whenever
 * the Dracula theme is active, which sets `data-theme-name="dracula"` on the
 * document body.
 */
export const draculaBuiStyles = `
body[data-theme-name='dracula'] {
  --bui-ring: ${c.purple};
  --bui-scrollbar: ${c.background};
  --bui-scrollbar-thumb: ${c.currentLine};

  --bui-bg-app: ${c.background};
  --bui-bg-neutral-1: ${c.currentLine};
  --bui-bg-neutral-2: #4d5066;
  --bui-bg-neutral-3: #565970;
  --bui-bg-neutral-4: #5f627a;

  --bui-fg-primary: ${c.foreground};
  --bui-fg-secondary: #bfbfd0;
  --bui-fg-disabled: ${c.comment};
  --bui-fg-positive: ${c.green};
  --bui-fg-negative: ${c.red};
  --bui-fg-warning: ${c.orange};
  --bui-fg-announcement: ${c.cyan};

  --bui-border-1: ${c.comment};
  --bui-border-2: ${c.currentLine};

  --bui-accent-bg: ${c.purple};
  --bui-accent-bg-hover: ${c.pink};
  --bui-accent-bg-disabled: ${c.comment};
  --bui-accent-fg: ${c.background};
  --bui-accent-fg-disabled: ${c.currentLine};
}
`;
