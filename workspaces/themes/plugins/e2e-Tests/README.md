# e2e-Tests

A private plugin with a dev app and Playwright tests for the themes in this workspace.

## Dev app

Run `yarn start` in this directory to start a dev app on [localhost:3000](http://localhost:3000). It includes the catalog, search, settings and notifications plugins, and registers the Dracula theme from `@backstage-community/plugin-app-module-dracula`.

There is no backend. The dev app replaces the catalog, search and notifications APIs with in-memory mocks that hold sample data, see [`dev/mocks`](./dev/mocks).

## E2E tests

Run `yarn test:e2e` in the workspace root. The tests start the dev app and take a full-page screenshot of the catalog, entity, search, settings, notifications and e2e-Tests pages in the light, dark and Dracula themes.

Screenshots are saved to `screenshots/<theme>/<page>.png` in this directory and attached to the HTML report in `e2e-test-report`. Both are ignored by git.
