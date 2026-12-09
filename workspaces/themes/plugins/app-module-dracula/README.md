# @backstage-community/plugin-app-module-dracula

A frontend module for the `app` plugin that adds a [Dracula](https://draculatheme.com/) theme to Backstage apps built on the new frontend system.

## Installation

Add the package to your app:

```bash
yarn --cwd packages/app add @backstage-community/plugin-app-module-dracula
```

If your app uses feature discovery (`app.packages: all`), the module is picked up automatically. Otherwise, add it to your app's features:

```tsx
import appModuleDracula from '@backstage-community/plugin-app-module-dracula';

const app = createApp({
  features: [appModuleDracula],
});
```

The theme then appears as **Dracula** in the theme switcher on the settings page.
