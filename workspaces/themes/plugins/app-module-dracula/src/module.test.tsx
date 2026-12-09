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
import appModuleDracula, {
  draculaColors,
  draculaTheme,
  draculaThemeExtension,
} from '.';

describe('appModuleDracula', () => {
  it('registers the Dracula theme for the app plugin', async () => {
    expect(appModuleDracula.pluginId).toBe('app');

    const theme = createExtensionTester(draculaThemeExtension).get(
      ThemeBlueprint.dataRefs.theme,
    );
    expect(theme).toMatchObject({
      id: 'dracula',
      title: 'Dracula',
      variant: 'dark',
    });

    render(
      <theme.Provider>
        <span>Hello Dracula</span>
      </theme.Provider>,
    );
    expect(await screen.findByText('Hello Dracula')).toBeInTheDocument();

    const muiTheme = draculaTheme.getTheme('v5') as any;
    expect(muiTheme.palette.mode).toBe('dark');
    expect(muiTheme.palette.background.default).toBe(draculaColors.background);
    expect(muiTheme.palette.primary.main).toBe(draculaColors.purple);
  });
});
