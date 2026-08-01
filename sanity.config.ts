import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";

import { apiVersion, dataset, projectId } from "./sanity/lib/env";
import { schema } from "./sanity/schemaTypes";

export default defineConfig({
  name: "aybutik-studio",
  title: "AyButik — Управление сайтом",

  basePath: "/studio",

  projectId,
  dataset,
  schema,

  plugins: [
    structureTool(),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
