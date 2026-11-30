<div align="center">

# life.json Site

Landing page for the life.json specification

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE.md)

</div>

## Overview

Marketing and documentation site for [life.json](https://life.omni.dev), the portable digital identity specification.

## Features

- **React 19** with TanStack Start/Router
- **Tailwind CSS v4** for styling
- **Nitro v2** for SSR
- **Vite 7** for builds

## Development

```bash
bun i
bun dev
```

## Brand Kit

The logo, favicons, and app icons come from the Omni product catalog, not hand-kept files. `bun brand:sync` pulls the kit for the `productId` in `src/lib/config/app.config.ts` into `public/brand/` (and copies the favicon to `public/favicon.ico`). Commit the result, and run it again whenever the catalog logo changes:

```bash
bun brand:sync
```

## Docker

```bash
docker build -t life-json-site .
docker run -p 3000:3000 life-json-site
```

## License

The code in this repository is licensed under Apache 2.0, &copy; [Omni LLC](https://omni.dev). See [LICENSE.md](LICENSE.md) for more information.
