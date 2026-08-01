import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "./env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Revalidation is handled by Next.js (time-based + on-demand via the
  // /api/revalidate webhook), so we fetch straight from the API for freshness
  // instead of Sanity's CDN, which has its own short cache window.
  useCdn: false,
});
