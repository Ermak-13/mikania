# Mikania

Minimal pnpm workspace for independent Node.js/TypeScript tools built with Playwright.

## Workspace

- `apps/` — applications, including the Mikania site
- `packages/` — independently built `@mikania/*` packages
- `examples/` — runnable examples

Each direct child directory with a `package.json` is a workspace project. The root is private.

## Commands

```sh
pnpm install
pnpm test
pnpm --filter @mikania/your-package build
pnpm --filter @mikania/your-package test
```

`pnpm test` in a package runs its own `test` script. At the root it runs every workspace package's `test` script.

## Mikania site

The site introduces Playwright tools and documents AI Matchers at [mikania.dev](https://mikania.dev/).

```sh
pnpm site:dev
pnpm site:build
pnpm site:preview
```

`site:dev` runs the development site at `http://localhost:3000`. Run `site:build` before `site:preview` to preview the static output.

The production site is configured for `https://mikania.dev`. `pnpm install` installs the Husky pre-commit hook. When site or workspace dependencies are staged, the hook builds the site and stages `apps/site/build` with the commit. Stage all site changes before committing; the hook refuses to build from unstaged site changes. In Dokploy, select the `Static` build type, set the Git build path to `/apps/site/build`, and route the domain to container port `80`. The committed output is served directly, so Dokploy does not run pnpm.

## Adding a package

Replace `your-package` in the commands with the package name. Create `packages/your-package/package.json` with a name such as `@mikania/your-package`. Define package-local `build` and `test` scripts, plus `main`, `types`, `exports`, and `files` appropriate to its build output. Keep runtime dependencies in that package's manifest; root development dependencies are not part of its published package. A package that imports another workspace package can use a `workspace:` dependency range. Set `private` only for packages that must not be published.

Extend `../../tsconfig.json` in the package's `tsconfig.json`, and set its own `include`, `rootDir`, `outDir`, and declaration options. For Playwright tests, add a package-local `playwright.config.ts` that imports `../../playwright.config` and sets its own `testDir` and browser projects. Add `"test": "playwright test"` to the package scripts. The shared test runner is installed at the workspace root; a package using Playwright at runtime must declare that runtime dependency itself.

Build and pack a package from its own directory with `pnpm build` and `pnpm pack`. Browser binaries can be installed when a package's tests require a browser.

## Development

Development takes place in a private Gitea repository. Public source code is published on GitHub.

For provider and quality suite setup, see [Testing AI Matchers](packages/ai-matchers/TESTING.md).

## License

[MIT](LICENSE) © 2026 Maksim Yermalovich.
