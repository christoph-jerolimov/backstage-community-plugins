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
 * Backstage themes, `dracula` is registered by the Dracula app module.
 */
const themes = [
  { id: 'light', mode: 'light', name: 'backstage' },
  { id: 'dark', mode: 'dark', name: 'backstage' },
  { id: 'dracula', mode: 'dark', name: 'dracula' },
];

/**
 * The pages to take screenshots of, with a text that shows that the page has
 * loaded its content.
 */
const pages = [
  { name: 'catalog', path: '/catalog', waitFor: 'Example Website' },
  {
    name: 'catalog-entity',
    path: '/catalog/default/component/example-website',
    waitFor: 'The public website of the example organization.',
  },
  { name: 'search', path: '/search?query=example', waitFor: 'Example Website' },
  { name: 'settings', path: '/settings', waitFor: 'Appearance' },
  {
    name: 'notifications',
    path: '/notifications',
    waitFor: 'Deployment failed',
  },
  { name: 'e2e-tests', path: '/e2e-Tests', waitFor: 'Welcome to e2e-Tests!' },
];

const screenshotDir = `${__dirname}/../screenshots`;

for (const theme of themes) {
  test.describe(`${theme.id} theme`, () => {
    test.beforeEach(async ({ page }) => {
      // The app theme API reads the selected theme from local storage.
      await page.addInitScript(themeId => {
        window.localStorage.setItem('theme', themeId);
      }, theme.id);
    });

    for (const { name, path, waitFor } of pages) {
      test(`${name} page`, async ({ page }, testInfo) => {
        await page.goto(path);
        await expect(page.getByText(waitFor).first()).toBeVisible();

        const body = page.locator('body');
        await expect(body).toHaveAttribute('data-theme-mode', theme.mode);
        await expect(body).toHaveAttribute('data-theme-name', theme.name);

        // Give lazy loaded styles and images a moment to settle.
        await page.waitForLoadState('networkidle');

        const screenshotPath = `${screenshotDir}/${theme.id}/${name}.png`;
        await page.screenshot({
          path: screenshotPath,
          fullPage: true,
          animations: 'disabled',
        });
        await testInfo.attach(`${theme.id}-${name}`, {
          path: screenshotPath,
          contentType: 'image/png',
        });
      });
    }
  });
}
