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

import { createDevApp } from '@backstage/frontend-dev-utils';
import catalogPlugin from '@backstage/plugin-catalog/alpha';
import notificationsPlugin from '@backstage/plugin-notifications/alpha';
import searchPlugin from '@backstage/plugin-search/alpha';
import userSettingsPlugin from '@backstage/plugin-user-settings/alpha';
import appModuleDracula from '@backstage-community/plugin-app-module-dracula';
import appModuleHighContrast from '@backstage-community/plugin-app-module-high-contrast';
import appModuleSolarized from '@backstage-community/plugin-app-module-solarized';

import plugin from '../src';
import { catalogMockModule } from './mocks/catalog';
import { notificationsMockModule } from './mocks/notifications';
import { searchMockModule } from './mocks/search';

createDevApp({
  features: [
    plugin,
    appModuleDracula,
    appModuleSolarized,
    appModuleHighContrast,
    catalogPlugin,
    catalogMockModule,
    searchPlugin,
    searchMockModule,
    userSettingsPlugin,
    notificationsPlugin,
    notificationsMockModule,
  ],
});
