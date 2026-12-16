# @backstage-community/plugin-app-module-solarized

A frontend module for the `app` plugin that adds [Solarized](https://ethanschoonover.com/solarized/) Light and Solarized Dark themes to Backstage apps built on the new frontend system.

## Screenshots

The catalog and an entity page in the Solarized Light and Solarized Dark themes. Screenshots of more pages are in the [e2e-Tests plugin](../e2e-Tests/screenshots).

| Solarized Light                                                                                                                          | Solarized Dark                                                                                                                         |
| ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| <img src="../e2e-Tests/screenshots/solarized-light/catalog.png" alt="The catalog in the Solarized Light theme" width="400" />            | <img src="../e2e-Tests/screenshots/solarized-dark/catalog.png" alt="The catalog in the Solarized Dark theme" width="400" />            |
| <img src="../e2e-Tests/screenshots/solarized-light/catalog-entity.png" alt="The entity page in the Solarized Light theme" width="400" /> | <img src="../e2e-Tests/screenshots/solarized-dark/catalog-entity.png" alt="The entity page in the Solarized Dark theme" width="400" /> |

## Installation

Add the package to your app:

```bash
yarn --cwd packages/app add @backstage-community/plugin-app-module-solarized
```

If your app uses feature discovery (`app.packages: all`), the module is picked up automatically. Otherwise, add it to your app's features:

```tsx
import appModuleSolarized from '@backstage-community/plugin-app-module-solarized';

const app = createApp({
  features: [appModuleSolarized],
});
```

The themes then appear as **Solarized Light** and **Solarized Dark** in the theme switcher on the settings page.
