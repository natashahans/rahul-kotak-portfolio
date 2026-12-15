"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";

export default defineConfig({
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
                  .documentId("236b3d75-0ebc-42ee-9326-11c63044eb3c")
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
