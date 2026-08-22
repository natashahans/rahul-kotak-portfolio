"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";

export default defineConfig({
  name: "rahul_portfolio",
  title: "Rahul Kotak Portfolio",
  basePath: "/studio",
  projectId: projectId || "replace-with-sanity-project-id",
  dataset,
  plugins: [structureTool(), visionTool()],
  schema: { types: schemaTypes },
});
