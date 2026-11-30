/**
 * Application configuration
 */
const app = {
  // Product id in the omni-api catalog SSOT (`catalog/products.ts` `id`).
  // `bun brand:sync` pulls this product's logo kit into `public/brand`
  productId: "life-json",
  name: "life.json",
  description:
    "A composable JSON schema for your digital identity. Own your data. Take it anywhere.",
  tagline: "Portable digital identity",
  url: "https://life.omni.dev",
  organization: {
    name: "Omni",
    url: "https://omni.dev",
  },
  links: {
    schema: "https://github.com/omnidotdev/life-json-schema",
    github: "https://github.com/omnidotdev/life-json",
    threads: "https://www.threads.com/@omnidotdev",
  },
  // Legal links mirror the omni-api catalog SSOT
  legal: {
    privacy: "https://omni.dev/legal/privacy",
    terms: "https://omni.dev/legal/terms",
    cookies: "https://omni.dev/legal/cookies",
  },
};

export default app;
