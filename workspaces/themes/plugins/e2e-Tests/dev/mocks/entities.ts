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
  Entity,
  EntityRelation,
  RELATION_HAS_MEMBER,
  RELATION_HAS_PART,
  RELATION_MEMBER_OF,
  RELATION_OWNED_BY,
  RELATION_OWNER_OF,
  RELATION_PART_OF,
  stringifyEntityRef,
} from '@backstage/catalog-model';

const rawEntities: Entity[] = [
  {
    apiVersion: 'backstage.io/v1alpha1',
    kind: 'Component',
    metadata: {
      name: 'example-website',
      namespace: 'default',
      title: 'Example Website',
      description: 'The public website of the example organization.',
      tags: ['website', 'react'],
    },
    spec: {
      type: 'website',
      lifecycle: 'production',
      owner: 'group:default/team-a',
      system: 'examples',
    },
  },
  {
    apiVersion: 'backstage.io/v1alpha1',
    kind: 'Component',
    metadata: {
      name: 'example-service',
      namespace: 'default',
      description: 'A backend service that powers the example website.',
      tags: ['java'],
    },
    spec: {
      type: 'service',
      lifecycle: 'experimental',
      owner: 'group:default/team-b',
      system: 'examples',
    },
  },
  {
    apiVersion: 'backstage.io/v1alpha1',
    kind: 'API',
    metadata: {
      name: 'example-api',
      namespace: 'default',
      description: 'The REST API of the example service.',
    },
    spec: {
      type: 'openapi',
      lifecycle: 'production',
      owner: 'group:default/team-b',
      definition: 'openapi: 3.0.0',
    },
  },
  {
    apiVersion: 'backstage.io/v1alpha1',
    kind: 'System',
    metadata: {
      name: 'examples',
      namespace: 'default',
      description: 'A system that groups the example components.',
    },
    spec: { owner: 'group:default/team-a' },
  },
  {
    apiVersion: 'backstage.io/v1alpha1',
    kind: 'Group',
    metadata: { name: 'team-a', namespace: 'default', title: 'Team A' },
    spec: { type: 'team', children: [], members: ['guest'] },
  },
  {
    apiVersion: 'backstage.io/v1alpha1',
    kind: 'Group',
    metadata: { name: 'team-b', namespace: 'default', title: 'Team B' },
    spec: { type: 'team', children: [] },
  },
  {
    apiVersion: 'backstage.io/v1alpha1',
    kind: 'User',
    metadata: { name: 'guest', namespace: 'default' },
    spec: {
      profile: { displayName: 'Guest User', email: 'guest@example.com' },
      memberOf: ['team-a'],
    },
  },
];

const relationPairs: Array<[string, string, string, string]> = [
  // [spec field, default kind, relation, reverse relation]
  ['owner', 'group', RELATION_OWNED_BY, RELATION_OWNER_OF],
  ['system', 'system', RELATION_PART_OF, RELATION_HAS_PART],
  ['memberOf', 'group', RELATION_MEMBER_OF, RELATION_HAS_MEMBER],
];

const toRef = (value: string, kind: string) =>
  value.includes(':') ? value : `${kind}:default/${value}`;

// The in-memory catalog does not run the catalog processors, so the relations
// that a real catalog would compute from the spec are added here.
function withRelations(all: Entity[]): Entity[] {
  const relations = new Map<string, EntityRelation[]>(
    all.map(entity => [stringifyEntityRef(entity), []]),
  );
  for (const entity of all) {
    const source = stringifyEntityRef(entity);
    for (const [field, kind, type, reverseType] of relationPairs) {
      const value = entity.spec?.[field];
      const targets = Array.isArray(value) ? value : [value];
      for (const target of targets) {
        if (typeof target !== 'string') continue;
        const targetRef = toRef(target, kind);
        relations.get(source)?.push({ type, targetRef });
        relations
          .get(targetRef)
          ?.push({ type: reverseType, targetRef: source });
      }
    }
  }
  return all.map(entity => ({
    ...entity,
    relations: relations.get(stringifyEntityRef(entity)),
  }));
}

/**
 * Sample entities shown in the dev app's catalog.
 */
export const entities: Entity[] = withRelations(rawEntities);
