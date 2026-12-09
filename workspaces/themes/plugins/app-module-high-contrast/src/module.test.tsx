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
import appModuleHighContrast, {
  highContrastColors,
  highContrastDarkTheme,
  highContrastDarkThemeExtension,
  highContrastLightTheme,
  highContrastLightThemeExtension,
} from '.';

// WCAG relative luminance and contrast ratio of two hex colors.
function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map(i => {
    const value = parseInt(hex.slice(i, i + 2), 16) / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

describe('appModuleHighContrast', () => {
  it.each([
    {
      getTheme: () =>
        createExtensionTester(highContrastLightThemeExtension).get(
          ThemeBlueprint.dataRefs.theme,
        ),
      unifiedTheme: highContrastLightTheme,
      id: 'high-contrast-light',
      title: 'High Contrast Light',
      variant: 'light' as const,
    },
    {
      getTheme: () =>
        createExtensionTester(highContrastDarkThemeExtension).get(
          ThemeBlueprint.dataRefs.theme,
        ),
      unifiedTheme: highContrastDarkTheme,
      id: 'high-contrast-dark',
      title: 'High Contrast Dark',
      variant: 'dark' as const,
    },
  ])(
    'registers the $title theme for the app plugin',
    async ({ getTheme, unifiedTheme, id, title, variant }) => {
      expect(appModuleHighContrast.pluginId).toBe('app');

      const theme = getTheme();
      expect(theme).toMatchObject({ id, title, variant });

      render(
        <theme.Provider>
          <span>Hello {title}</span>
        </theme.Provider>,
      );
      expect(await screen.findByText(`Hello ${title}`)).toBeInTheDocument();
      expect(document.body).toHaveAttribute('data-theme-name', id);

      const colors = highContrastColors[variant];
      const muiTheme = unifiedTheme.getTheme('v5') as any;
      expect(muiTheme.palette.mode).toBe(variant);
      expect(muiTheme.palette.background.default).toBe(colors.background);
      expect(muiTheme.palette.text.primary).toBe(colors.text);
      expect(muiTheme.palette.primary.main).toBe(colors.accent);

      // The sidebar is separated from the page content by a border.
      const v4Theme = unifiedTheme.getTheme('v4') as any;
      expect(v4Theme.overrides.BackstageSidebar.drawer.borderRight).toBe(
        `1px solid ${colors.border}`,
      );
      // The selected sidebar item has a wider indicator.
      expect(v4Theme.overrides.BackstageSidebarItem.selected['&$root']).toEqual(
        { borderLeftWidth: 6 },
      );
    },
  );

  it.each(['light', 'dark'] as const)(
    'meets the WCAG AAA contrast ratio in the %s theme',
    variant => {
      const colors = highContrastColors[variant];
      for (const foreground of [
        colors.text,
        colors.secondaryText,
        colors.accent,
        colors.accentHover,
        colors.error,
        colors.warning,
        colors.success,
        colors.info,
      ]) {
        expect(contrast(foreground, colors.background)).toBeGreaterThanOrEqual(
          7,
        );
      }
      expect(contrast(colors.accentText, colors.accent)).toBeGreaterThanOrEqual(
        7,
      );
      // Non-text elements, like the focus outline, need at least 3:1.
      expect(contrast(colors.focus, colors.background)).toBeGreaterThanOrEqual(
        3,
      );
    },
  );
});
