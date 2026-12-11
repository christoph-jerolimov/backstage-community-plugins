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
import {
  ApiBlueprint,
  createFrontendModule,
} from '@backstage/frontend-plugin-api';
import { MockSearchApi, searchApiRef } from '@backstage/plugin-search-react';
import { entities } from './entities';

/**
 * Replaces the search API with a mock that returns the sample entities for
 * every query.
 */
export const searchMockModule = createFrontendModule({
  pluginId: 'search',
  extensions: [
    ApiBlueprint.make({
      params: defineParams =>
        defineParams({
          api: searchApiRef,
          deps: {},
          factory: () =>
            new MockSearchApi({
              numberOfResults: entities.length,
              results: entities.map(entity => ({
                type: 'software-catalog',
                document: {
                  title: entity.metadata.title ?? entity.metadata.name,
                  text: entity.metadata.description ?? '',
                  location: `/catalog/${
                    entity.metadata.namespace ?? 'default'
                  }/${entity.kind.toLocaleLowerCase('en-US')}/${
                    entity.metadata.name
                  }`,
                },
              })),
            }),
        }),
    }),
  ],
});
