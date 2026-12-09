# @backstage-community/plugin-app-module-high-contrast

A frontend module for the `app` plugin that adds high contrast light and dark themes to Backstage apps built on the new frontend system.

The themes are meant for users who need stronger contrast:

- All text has a contrast ratio of at least 7:1 against the background, the WCAG AAA level.
- Keyboard focus is shown with a thick outline.
- Cards are outlined, and links outside of the sidebar are underlined.

## Installation

Add the package to your app:

```bash
yarn --cwd packages/app add @backstage-community/plugin-app-module-high-contrast
```

If your app uses feature discovery (`app.packages: all`), the module is picked up automatically. Otherwise, add it to your app's features:

```tsx
import appModuleHighContrast from '@backstage-community/plugin-app-module-high-contrast';

const app = createApp({
  features: [appModuleHighContrast],
});
```

The themes then appear as **High Contrast Light** and **High Contrast Dark** in the theme switcher on the settings page.
