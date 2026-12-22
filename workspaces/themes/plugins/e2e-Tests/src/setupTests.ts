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

import '@testing-library/jest-dom';
import { TextDecoder, TextEncoder } from 'node:util';
import {
  BroadcastChannel,
  MessageChannel,
  MessagePort,
} from 'node:worker_threads';
import {
  ReadableStream,
  TransformStream,
  WritableStream,
} from 'node:stream/web';

// msw v2 relies on these Node.js globals, which the jsdom test environment
// does not provide.
const nodeGlobals = {
  TextDecoder,
  TextEncoder,
  BroadcastChannel,
  MessageChannel,
  MessagePort,
  ReadableStream,
  TransformStream,
  WritableStream,
};
for (const [name, value] of Object.entries(nodeGlobals)) {
  if (!(name in globalThis)) {
    Object.defineProperty(globalThis, name, { value, writable: true });
  }
}
