"use client";

import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { isSanityConfigured } from "@/sanity/env";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return <main style={{ padding: 48, fontFamily: "Arial, sans-serif" }}><h1>CMS setup required</h1><p>Add NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET to enable Rahul’s editor.</p></main>;
  }
  return <NextStudio config={config} />;
}
