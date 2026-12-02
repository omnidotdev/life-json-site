import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";

import ogImageAsset from "@/assets/og/og.png?url";
import app from "@/lib/config/app.config";
import appCss from "@/lib/styles/globals.css?url";

import type { PropsWithChildren } from "react";

/**
 * Absolute URL of the share image. It is imported so Vite fingerprints it
 * (`/assets/og-<hash>.png`): link previews cache an image by URL for days, so
 * a changed image must get a new URL, and the hash does that automatically.
 * The unversioned `public/og.png` keeps serving links already shared
 */
const ogImage = new URL(ogImageAsset, app.url).toString();

/**
 * Root route
 */
export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: `${app.name} - ${app.tagline}`,
      },
      {
        name: "description",
        content: app.description,
      },
      {
        property: "og:title",
        content: `${app.name} - ${app.tagline}`,
      },
      {
        property: "og:description",
        content: app.description,
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:url",
        content: app.url,
      },
      {
        property: "og:image",
        content: ogImage,
      },
      {
        property: "og:image:width",
        content: "1200",
      },
      {
        property: "og:image:height",
        content: "630",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:title",
        content: `${app.name} - ${app.tagline}`,
      },
      {
        name: "twitter:description",
        content: app.description,
      },
      {
        name: "twitter:image",
        content: ogImage,
      },
      {
        name: "twitter:creator",
        content: "@omnidotdev",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: app.url,
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      // Icons come from the synced catalog brand kit (`bun brand:sync`)
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/brand/mark.svg",
      },
      // .ico fallback for surfaces that don't read SVG favicons (link previews, iMessage)
      { rel: "icon", href: "/brand/favicon.ico", sizes: "any" },
      {
        rel: "apple-touch-icon",
        sizes: "180x180",
        href: "/brand/apple-touch-icon.png",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: app.name,
          url: app.url,
          description: app.description,
        }),
      },
    ],
  }),
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

/**
 * Root document
 */
function RootDocument({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>

      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

export default RootDocument;
