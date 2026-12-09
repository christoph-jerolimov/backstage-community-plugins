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

import { expect, test } from '@playwright/test';

/**
 * The themes to take screenshots in. `light` and `dark` are the default
 * Backstage themes, the others are registered by the app modules in this
 * workspace.
 */
const themes = [
  {
    id: 'light',
    mode: 'light',
    name: 'backstage',
    colors: {
      background: 'rgb(245, 245, 245)',
      text: 'rgb(0, 0, 0)',
      accent: '#1f5493',
      link: 'rgb(31, 84, 147)',
      navIndicator: 'rgb(155, 240, 225)',
    },
  },
  {
    id: 'dark',
    mode: 'dark',
    name: 'backstage',
    colors: {
      background: 'rgb(51, 51, 51)',
      text: 'rgb(255, 255, 255)',
      accent: '#9cc9ff',
      link: 'rgb(156, 201, 255)',
      navIndicator: 'rgb(155, 240, 225)',
    },
  },
  {
    id: 'dracula',
    mode: 'dark',
    name: 'dracula',
    colors: {
      background: 'rgb(40, 42, 54)',
      text: 'rgb(248, 248, 242)',
      accent: '#bd93f9',
      link: 'rgb(189, 147, 249)',
      navIndicator: 'rgb(189, 147, 249)',
    },
  },
  {
    id: 'solarized-light',
    mode: 'light',
    name: 'solarized-light',
    colors: {
      background: 'rgb(253, 246, 227)',
      text: 'rgb(88, 110, 117)',
      accent: '#268bd2',
      link: 'rgb(38, 139, 210)',
      navIndicator: 'rgb(181, 137, 0)',
    },
  },
  {
    id: 'solarized-dark',
    mode: 'dark',
    name: 'solarized-dark',
    colors: {
      background: 'rgb(0, 43, 54)',
      text: 'rgb(147, 161, 161)',
      accent: '#268bd2',
      link: 'rgb(38, 139, 210)',
      navIndicator: 'rgb(181, 137, 0)',
    },
  },
  {
    id: 'high-contrast-light',
    mode: 'light',
    name: 'high-contrast-light',
    colors: {
      background: 'rgb(255, 255, 255)',
      text: 'rgb(0, 0, 0)',
      accent: '#0000cc',
      link: 'rgb(0, 0, 204)',
      navIndicator: 'rgb(0, 0, 204)',
      sidebarBorder: 'rgb(0, 0, 0)',
      navIndicatorWidth: '6px',
    },
  },
  {
    id: 'high-contrast-dark',
    mode: 'dark',
    name: 'high-contrast-dark',
    colors: {
      background: 'rgb(0, 0, 0)',
      text: 'rgb(255, 255, 255)',
      accent: '#ffff00',
      link: 'rgb(255, 255, 0)',
      navIndicator: 'rgb(255, 255, 0)',
      sidebarBorder: 'rgb(255, 255, 255)',
      navIndicatorWidth: '6px',
    },
  },
];

/**
 * The pages to take screenshots of, with a text that shows that the page has
 * loaded its content, whether a sidebar item is selected on the page, and
 * whether the page links to the example website.
 */
const pages = [
  {
    name: 'catalog',
    path: '/catalog',
    waitFor: 'Example Website',
    navItem: true,
    link: true,
  },
  {
    name: 'catalog-entity',
    path: '/catalog/default/component/example-website',
    waitFor: 'The public website of the example organization.',
    navItem: true,
    link: false,
  },
  {
    name: 'search',
    path: '/search?query=example',
    waitFor: 'Example Website',
    navItem: true,
    link: true,
  },
  {
    name: 'settings',
    path: '/settings',
    waitFor: 'Appearance',
    navItem: true,
    link: false,
  },
  {
    name: 'notifications',
    path: '/notifications',
    waitFor: 'Deployment failed',
    navItem: true,
    link: false,
  },
  {
    name: 'e2e-tests',
    path: '/e2e-Tests',
    waitFor: 'Welcome to e2e-Tests!',
    navItem: false,
    link: false,
  },
];

// The apps use the operating system's UI font by default, which differs
// between machines and changes the layout of the screenshots. The tests use
// the same bundled font everywhere instead.
const fontFile = require.resolve(
  '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
);
const fontUrl = '/__e2e-tests__/font.woff2';
const fontFamily = 'E2E Tests Font';
const fontStyles = `
  @font-face {
    font-family: '${fontFamily}';
    font-weight: 100 900;
    src: url('${fontUrl}') format('woff2');
  }
  *, *::before, *::after {
    font-family: '${fontFamily}', sans-serif !important;
  }
`;

for (const theme of themes) {
  test.describe(`${theme.id} theme`, () => {
    test.beforeEach(async ({ page }) => {
      // Dates and relative times on the pages are based on this time.
      await page.clock.setFixedTime(new Date('2026-01-15T10:00:00Z'));

      await page.route(`**${fontUrl}`, route =>
        route.fulfill({ path: fontFile, contentType: 'font/woff2' }),
      );

      await page.addInitScript(
        ({ themeId, styles }) => {
          // The app theme API reads the selected theme from local storage.
          window.localStorage.setItem('theme', themeId);

          document.addEventListener('DOMContentLoaded', () => {
            const style = document.createElement('style');
            style.textContent = styles;
            document.head.appendChild(style);
          });
        },
        { themeId: theme.id, styles: fontStyles },
      );
    });

    for (const { name, path, waitFor, navItem, link } of pages) {
      test(`${name} page`, async ({ page }) => {
        await page.goto(path);
        await expect(page.getByText(waitFor).first()).toBeVisible();

        const body = page.locator('body');
        await expect(body).toHaveAttribute('data-theme-mode', theme.mode);
        await expect(body).toHaveAttribute('data-theme-name', theme.name);

        // The screenshot comparison tolerates small differences so that font
        // rendering does not break it, which can hide a change of a color
        // that only covers a few pixels. These checks catch those exactly.
        const { colors } = theme;
        await expect(body).toHaveCSS('background-color', colors.background);
        await expect(body).toHaveCSS('color', colors.text);
        expect(
          await body.evaluate(el =>
            window
              .getComputedStyle(el)
              .getPropertyValue('--bui-accent-bg')
              .trim(),
          ),
        ).toBe(colors.accent);
        // Only the high contrast themes separate the sidebar with a border.
        const sidebar = page.locator('[class*="BackstageSidebar-drawer-"]');
        if ('sidebarBorder' in colors) {
          await expect(sidebar).toHaveCSS('border-right-width', '1px');
          await expect(sidebar).toHaveCSS(
            'border-right-color',
            colors.sidebarBorder,
          );
        } else {
          await expect(sidebar).toHaveCSS('border-right-width', '0px');
        }
        if (navItem) {
          const selectedItem = page
            .locator('nav [aria-current="page"]')
            .first();
          await expect(selectedItem).toHaveCSS(
            'border-left-color',
            colors.navIndicator,
          );
          await expect(selectedItem).toHaveCSS(
            'border-left-width',
            'navIndicatorWidth' in colors ? colors.navIndicatorWidth : '3px',
          );
        }
        if (link) {
          await expect(
            page.getByRole('link', { name: 'Example Website' }).first(),
          ).toHaveCSS('color', colors.link);
        }

        // Wait for lazy loaded styles, images and the bundled font.
        await page.waitForLoadState('networkidle');
        const fontLoaded = await page.evaluate(async family => {
          await document.fonts.load(`16px '${family}'`);
          await document.fonts.ready;
          return document.fonts.check(`16px '${family}'`);
        }, fontFamily);
        expect(fontLoaded).toBe(true);

        await expect(page).toHaveScreenshot([theme.id, `${name}.png`], {
          fullPage: true,
        });
      });
    }
  });
}
