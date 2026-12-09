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

import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  webServer: process.env.PLAYWRIGHT_URL
    ? []
    : {
        command: 'yarn start',
        cwd: 'plugins/e2e-Tests',
        port: 3000,
        reuseExistingServer: true,
        timeout: 120000,
      },

  retries: process.env.CI ? 2 : 0,

  timeout: 30000,
  expect: { timeout: 10000 },

  reporter: [['html', { open: 'never', outputFolder: 'e2e-test-report' }]],

  testDir: 'plugins/e2e-Tests/tests',
  outputDir: 'node_modules/.cache/e2e-test-results',

  use: {
    ...devices['Desktop Chrome'],
    baseURL: process.env.PLAYWRIGHT_URL ?? 'http://localhost:3000',
    viewport: { width: 1280, height: 800 },
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    actionTimeout: 10000,
    // Allows running the tests with a browser that is installed elsewhere,
    // for example: PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/path/to/chromium
    launchOptions: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
      ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH }
      : undefined,
  },
});
