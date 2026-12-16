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
import { ReactNode } from 'react';
import { UnifiedTheme, UnifiedThemeProvider } from '@backstage/theme';
import { createFrontendModule } from '@backstage/frontend-plugin-api';
import { ThemeBlueprint } from '@backstage/plugin-app-react';
import {
  solarizedBuiStyles,
  solarizedDarkTheme,
  solarizedLightTheme,
} from './theme';

function createProvider(theme: UnifiedTheme, themeName: string) {
  return ({ children }: { children: ReactNode }) => (
    <UnifiedThemeProvider theme={theme} themeName={themeName}>
      <style>{solarizedBuiStyles}</style>
      {children}
    </UnifiedThemeProvider>
  );
}

/**
 * Adds the "Solarized Light" theme to the app.
 *
 * @public
 */
export const solarizedLightThemeExtension = ThemeBlueprint.make({
  name: 'solarized-light',
  params: {
    theme: {
      id: 'solarized-light',
      title: 'Solarized Light',
      variant: 'light',
      Provider: createProvider(solarizedLightTheme, 'solarized-light'),
    },
  },
});

/**
 * Adds the "Solarized Dark" theme to the app.
 *
 * @public
 */
export const solarizedDarkThemeExtension = ThemeBlueprint.make({
  name: 'solarized-dark',
  params: {
    theme: {
      id: 'solarized-dark',
      title: 'Solarized Dark',
      variant: 'dark',
      Provider: createProvider(solarizedDarkTheme, 'solarized-dark'),
    },
  },
});

/**
 * Frontend module for the app plugin that registers the Solarized Light and
 * Solarized Dark themes.
 *
 * @public
 */
export const appModuleSolarized = createFrontendModule({
  pluginId: 'app',
  extensions: [solarizedLightThemeExtension, solarizedDarkThemeExtension],
});
