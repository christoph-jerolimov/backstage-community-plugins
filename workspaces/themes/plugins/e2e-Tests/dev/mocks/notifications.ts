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
import {
  notificationsApiRef,
  type GetNotificationsOptions,
  type NotificationsApi,
  type UpdateNotificationsOptions,
} from '@backstage/plugin-notifications';
import type {
  Notification,
  NotificationSettings,
} from '@backstage/plugin-notifications-common';

const now = Date.now();
const minutes = (n: number) => new Date(now - n * 60 * 1000);

/**
 * An in-memory notifications API with a few sample notifications.
 */
class InMemoryNotificationsApi implements NotificationsApi {
  private notifications: Notification[] = [
    {
      id: '1',
      user: 'user:default/guest',
      created: minutes(5),
      origin: 'plugin:catalog',
      payload: {
        title: 'Example Website was updated',
        description: 'A new version of the example website was registered.',
        link: '/catalog/default/component/example-website',
        severity: 'normal',
        topic: 'catalog',
      },
    },
    {
      id: '2',
      user: 'user:default/guest',
      created: minutes(60),
      origin: 'plugin:scaffolder',
      payload: {
        title: 'Deployment failed',
        description: 'The deployment of example-service failed.',
        severity: 'high',
        topic: 'deployments',
      },
    },
    {
      id: '3',
      user: null,
      created: minutes(60 * 24),
      read: minutes(60 * 20),
      origin: 'plugin:app',
      payload: {
        title: 'Welcome to Backstage',
        description: 'This is a broadcast notification for all users.',
        severity: 'low',
        topic: 'announcements',
      },
    },
  ];

  private settings: NotificationSettings = { channels: [] };

  async getNotifications(options?: GetNotificationsOptions) {
    let result = this.notifications;
    if (options?.read !== undefined) {
      result = result.filter(n => !!n.read === options.read);
    }
    if (options?.saved !== undefined) {
      result = result.filter(n => !!n.saved === options.saved);
    }
    const offset = options?.offset ?? 0;
    return {
      notifications: result.slice(offset, offset + (options?.limit ?? 50)),
      totalCount: result.length,
    };
  }

  async getNotification(id: string) {
    const notification = this.notifications.find(n => n.id === id);
    if (!notification) {
      throw new Error(`Notification ${id} not found`);
    }
    return notification;
  }

  async getStatus() {
    const read = this.notifications.filter(n => n.read).length;
    return { read, unread: this.notifications.length - read };
  }

  async updateNotifications({ ids, read, saved }: UpdateNotificationsOptions) {
    const toggle = (value: boolean | undefined, current?: Date) => {
      if (value === undefined) return current;
      return value ? current ?? new Date() : undefined;
    };
    this.notifications = this.notifications.map(n =>
      ids.includes(n.id)
        ? { ...n, read: toggle(read, n.read), saved: toggle(saved, n.saved) }
        : n,
    );
    return this.notifications.filter(n => ids.includes(n.id));
  }

  async getNotificationSettings() {
    return this.settings;
  }

  async updateNotificationSettings(settings: NotificationSettings) {
    this.settings = settings;
    return settings;
  }

  async getTopics() {
    const topics = this.notifications
      .map(n => n.payload.topic)
      .filter((topic): topic is string => !!topic);
    return { topics: [...new Set(topics)] };
  }
}

/**
 * Replaces the notifications API with an in-memory implementation that holds
 * a few sample notifications.
 */
export const notificationsMockModule = createFrontendModule({
  pluginId: 'notifications',
  extensions: [
    ApiBlueprint.make({
      params: defineParams =>
        defineParams({
          api: notificationsApiRef,
          deps: {},
          factory: () => new InMemoryNotificationsApi(),
        }),
    }),
  ],
});
