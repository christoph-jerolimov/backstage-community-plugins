# Themes

This workspace contains themes for Backstage apps built on the [new frontend system](https://backstage.io/docs/frontend-system/). Each theme is a frontend module for the `app` plugin, which adds it to the theme switcher on the settings page.

## Plugins

- [`@backstage-community/plugin-app-module-dracula`](./plugins/app-module-dracula): A Dracula theme.
- [`@backstage-community/plugin-app-module-solarized`](./plugins/app-module-solarized): Solarized Light and Solarized Dark themes.
- [`@backstage-community/plugin-app-module-high-contrast`](./plugins/app-module-high-contrast): High contrast light and dark themes that meet the WCAG AAA contrast ratio.
- [`e2e-Tests`](./plugins/e2e-Tests): A private plugin with a dev app and screenshot tests for all themes.

## Screenshots

The catalog in each theme. Screenshots of more pages are in the [e2e-Tests plugin](./plugins/e2e-Tests/screenshots).

|                                                                                                                                                                        |                                                                                                                                                                           |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Light (default)**<br /><img src="./plugins/e2e-Tests/screenshots/light/catalog.png" alt="The catalog in the Light (default) theme" width="400" />                    | **Dark (default)**<br /><img src="./plugins/e2e-Tests/screenshots/dark/catalog.png" alt="The catalog in the Dark (default) theme" width="400" />                          |
| **Dracula**<br /><img src="./plugins/e2e-Tests/screenshots/dracula/catalog.png" alt="The catalog in the Dracula theme" width="400" />                                  | **Solarized Light**<br /><img src="./plugins/e2e-Tests/screenshots/solarized-light/catalog.png" alt="The catalog in the Solarized Light theme" width="400" />             |
| **Solarized Dark**<br /><img src="./plugins/e2e-Tests/screenshots/solarized-dark/catalog.png" alt="The catalog in the Solarized Dark theme" width="400" />             | **High Contrast Light**<br /><img src="./plugins/e2e-Tests/screenshots/high-contrast-light/catalog.png" alt="The catalog in the High Contrast Light theme" width="400" /> |
| **High Contrast Dark**<br /><img src="./plugins/e2e-Tests/screenshots/high-contrast-dark/catalog.png" alt="The catalog in the High Contrast Dark theme" width="400" /> |                                                                                                                                                                           |

## Getting Started

Install the dependencies:

```sh
yarn install
```

Start the dev app with all themes on [localhost:3000](http://localhost:3000):

```sh
cd plugins/e2e-Tests
yarn start
```

Run the screenshot tests, and update the screenshots after an intended visual change:

```sh
yarn test:e2e
yarn test:e2e:update
```

See the [e2e-Tests plugin](./plugins/e2e-Tests) for details.
