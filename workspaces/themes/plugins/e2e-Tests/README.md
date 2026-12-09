# e2e-Tests

A private plugin with a dev app and Playwright tests for the themes in this workspace.

## Dev app

Run `yarn start` in this directory to start a dev app on [localhost:3000](http://localhost:3000). It includes the catalog, search, settings and notifications plugins, and registers the Dracula, Solarized and High Contrast themes from the app modules in this workspace.

There is no backend. The dev app replaces the catalog, search and notifications APIs with in-memory mocks that hold sample data, see [`dev/mocks`](./dev/mocks).

## E2E tests

Run `yarn test:e2e` in the workspace root. The tests start the dev app and compare a full-page screenshot of the catalog, entity, search, settings, notifications and e2e-Tests pages in each theme (the default light and dark themes, Dracula, Solarized Light and Dark, and High Contrast Light and Dark) against the screenshots in [`screenshots`](./screenshots).

The screenshots are committed. After an intended visual change, run `yarn test:e2e:update` and commit the updated files. CI only compares and never writes them.

To keep the comparison stable on different machines and in CI:

- All text is rendered with the same bundled font (Inter) instead of the operating system's UI font.
- The clock, time zone and locale are fixed.
- The comparison ignores small differences, such as in font anti-aliasing.

Because of that tolerance, a color change that only covers a few pixels would not fail the screenshot comparison. The tests therefore also check the main theme colors (background, text, accent, links and the sidebar indicator) directly.
