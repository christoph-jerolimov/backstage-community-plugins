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
  highContrastDarkTheme,
  highContrastLightTheme,
  highContrastStyles,
} from './theme';

function createProvider(theme: UnifiedTheme, themeName: string) {
  return ({ children }: { children: ReactNode }) => (
    <UnifiedThemeProvider theme={theme} themeName={themeName}>
      <style>{highContrastStyles}</style>
      {children}
    </UnifiedThemeProvider>
  );
}

/**
 * Adds the "High Contrast Light" theme to the app.
 *
 * @public
 */
export const highContrastLightThemeExtension = ThemeBlueprint.make({
  name: 'high-contrast-light',
  params: {
    theme: {
      id: 'high-contrast-light',
      title: 'High Contrast Light',
      variant: 'light',
      Provider: createProvider(highContrastLightTheme, 'high-contrast-light'),
    },
  },
});

/**
 * Adds the "High Contrast Dark" theme to the app.
 *
 * @public
 */
export const highContrastDarkThemeExtension = ThemeBlueprint.make({
  name: 'high-contrast-dark',
  params: {
    theme: {
      id: 'high-contrast-dark',
      title: 'High Contrast Dark',
      variant: 'dark',
      Provider: createProvider(highContrastDarkTheme, 'high-contrast-dark'),
    },
  },
});

/**
 * Frontend module for the app plugin that registers the High Contrast Light
 * and High Contrast Dark themes.
 *
 * @public
 */
export const appModuleHighContrast = createFrontendModule({
  pluginId: 'app',
  extensions: [highContrastLightThemeExtension, highContrastDarkThemeExtension],
});
