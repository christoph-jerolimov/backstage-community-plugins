# @backstage-community/plugin-app-module-high-contrast

A frontend module for the `app` plugin that adds high contrast light and dark themes to Backstage apps built on the new frontend system.

The themes are meant for users who need stronger contrast:

- All text has a contrast ratio of at least 7:1 against the background, the WCAG AAA level.
- Keyboard focus is shown with a thick outline.
- The sidebar and cards are outlined, and links outside of the sidebar are underlined.
- The selected sidebar item has a wider indicator.

## Screenshots

The catalog and an entity page in the High Contrast Light and High Contrast Dark themes. Screenshots of more pages are in the [e2e-Tests plugin](../e2e-Tests/screenshots).

| High Contrast Light                                                                                                                              | High Contrast Dark                                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| <img src="../e2e-Tests/screenshots/high-contrast-light/catalog.png" alt="The catalog in the High Contrast Light theme" width="400" />            | <img src="../e2e-Tests/screenshots/high-contrast-dark/catalog.png" alt="The catalog in the High Contrast Dark theme" width="400" />            |
| <img src="../e2e-Tests/screenshots/high-contrast-light/catalog-entity.png" alt="The entity page in the High Contrast Light theme" width="400" /> | <img src="../e2e-Tests/screenshots/high-contrast-dark/catalog-entity.png" alt="The entity page in the High Contrast Dark theme" width="400" /> |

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
