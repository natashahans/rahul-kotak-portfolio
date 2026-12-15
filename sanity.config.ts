"use client";

import { useEffect } from "react";
import { defineConfig, type LayoutProps } from "sanity";
import { useRouter } from "sanity/router";
import { structureTool } from "sanity/structure";
import { dataset, portfolioId, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";

function PortfolioLayout(props: LayoutProps) {
  const { state, navigateUrl } = useRouter();
  useEffect(() => {
    const { pathname, search, hash } = window.location;
    if (/^\/studio(?:\/structure)?\/?$/.test(pathname)) {
      navigateUrl({ path: "/studio/structure/portfolio" + search + hash, replace: true });
    }
  }, [state, navigateUrl]);
  return props.renderDefault(props);
}

export default defineConfig({
  studio: { components: { layout: PortfolioLayout } },
  name: "rahul_portfolio",
  title: "Rahul Kotak Portfolio",
  projectId,
  dataset,
  plugins: [
    structureTool({
      title: "Website editor",
      structure: (S) =>
        S.list()
          .title("Website")
          .items([
            S.listItem()
              .id("portfolio")
              .title("Edit your website")
              .schemaType("siteContent")
              .child(
                S.document()
                  .schemaType("siteContent")
                  .documentId(portfolioId)
                  .title("Edit your website"),
              ),
          ]),
    }),
  ],
  document: {
    newDocumentOptions: (options) => options.filter((option) => option.templateId !== "siteContent"),
    actions: (actions, { schemaType }) =>
      schemaType === "siteContent"
        ? actions.filter(({ action }) => action !== "duplicate" && action !== "delete" && action !== "unpublish")
        : actions,
  },
  schema: { types: schemaTypes },
});
