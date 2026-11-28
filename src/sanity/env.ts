export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "tsnghwn8";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2026-08-22";
export const isSanityConfigured = Boolean(projectId);
