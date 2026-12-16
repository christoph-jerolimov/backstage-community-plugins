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
import { render, screen } from '@testing-library/react';
import { createExtensionTester } from '@backstage/frontend-test-utils';
import { ThemeBlueprint } from '@backstage/plugin-app-react';
import appModuleSolarized, {
  solarizedColors,
  solarizedDarkTheme,
  solarizedDarkThemeExtension,
  solarizedLightTheme,
  solarizedLightThemeExtension,
} from '.';

describe('appModuleSolarized', () => {
  it.each([
    {
      getTheme: () =>
        createExtensionTester(solarizedLightThemeExtension).get(
          ThemeBlueprint.dataRefs.theme,
        ),
      unifiedTheme: solarizedLightTheme,
      id: 'solarized-light',
      title: 'Solarized Light',
      variant: 'light',
      background: solarizedColors.base3,
    },
    {
      getTheme: () =>
        createExtensionTester(solarizedDarkThemeExtension).get(
          ThemeBlueprint.dataRefs.theme,
        ),
      unifiedTheme: solarizedDarkTheme,
      id: 'solarized-dark',
      title: 'Solarized Dark',
      variant: 'dark',
      background: solarizedColors.base03,
    },
  ])(
    'registers the $title theme for the app plugin',
    async ({ getTheme, unifiedTheme, id, title, variant, background }) => {
      expect(appModuleSolarized.pluginId).toBe('app');

      const theme = getTheme();
      expect(theme).toMatchObject({ id, title, variant });

      render(
        <theme.Provider>
          <span>Hello {title}</span>
        </theme.Provider>,
      );
      expect(await screen.findByText(`Hello ${title}`)).toBeInTheDocument();
      expect(document.body).toHaveAttribute('data-theme-name', id);

      const muiTheme = unifiedTheme.getTheme('v5') as any;
      expect(muiTheme.palette.mode).toBe(variant);
      expect(muiTheme.palette.background.default).toBe(background);
      expect(muiTheme.palette.primary.main).toBe(solarizedColors.blue);
    },
  );
});
