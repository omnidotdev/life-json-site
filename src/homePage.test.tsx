import { describe, expect, test } from "bun:test";

import { renderToStaticMarkup } from "react-dom/server";

import app from "@/lib/config/app.config";
import { Route } from "@/routes/index";

/**
 * Render the landing page route component to static HTML
 */
const renderHomePage = () => {
  const HomePage = Route.options.component;

  if (!HomePage) throw new Error("landing route has no component");

  return renderToStaticMarkup(<HomePage />);
};

describe("landing page", () => {
  test("renders the product name, tagline, and description", () => {
    const html = renderHomePage();

    expect(html).toContain(`alt="${app.name}"`);
    expect(html).toContain(app.tagline);
    expect(html).toContain(app.description);
  });

  test("lists the schema slices", () => {
    const html = renderHomePage();

    for (const slice of ["identity", "preferences", "memories", "finances"])
      expect(html).toContain(`>${slice}</span>`);
  });

  test("links to the schema and source repositories", () => {
    const html = renderHomePage();

    expect(html).toContain(`href="${app.links.schema}"`);
    expect(html).toContain(`href="${app.links.github}"`);
  });

  test("links to the legal policies", () => {
    const html = renderHomePage();

    for (const url of Object.values(app.legal))
      expect(html).toContain(`href="${url}"`);
  });
});
