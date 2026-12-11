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
import { UnifiedThemeProvider } from '@backstage/theme';
import { createFrontendModule } from '@backstage/frontend-plugin-api';
import { ThemeBlueprint } from '@backstage/plugin-app-react';
import { draculaBuiStyles, draculaTheme } from './theme';

/**
 * Adds the "Dracula" theme to the app.
 *
 * @public
 */
export const draculaThemeExtension = ThemeBlueprint.make({
  name: 'dracula',
  params: {
    theme: {
      id: 'dracula',
      title: 'Dracula',
      variant: 'dark',
      Provider: ({ children }) => (
        <UnifiedThemeProvider theme={draculaTheme} themeName="dracula">
          <style>{draculaBuiStyles}</style>
          {children}
        </UnifiedThemeProvider>
      ),
    },
  },
});

/**
 * Frontend module for the app plugin that registers the Dracula theme.
 *
 * @public
 */
export const appModuleDracula = createFrontendModule({
  pluginId: 'app',
  extensions: [draculaThemeExtension],
});
