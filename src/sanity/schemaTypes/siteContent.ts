import { defineArrayMember, defineField, defineType } from "sanity";

const link = (name: string, title: string) => defineField({ name, title, type: "url", validation: (rule) => rule.uri({ allowRelative: true, scheme: ["http", "https", "mailto"] }) });

export const siteContentType = defineType({
  name: "siteContent",
  title: "Portfolio content",
  type: "document",
  fields: [
    defineField({ name: "announcement", title: "Announcement bar", type: "string" }),
    defineField({ name: "hero", title: "Hero", type: "object", fields: [
      defineField({ name: "eyebrow", type: "string" }),
      defineField({ name: "title", type: "string" }),
      defineField({ name: "description", type: "text", rows: 2 }),
      defineField({ name: "primaryLabel", type: "string" }),
      link("primaryUrl", "Booking link (use #contact until Calendly/Cal is ready)"),
      defineField({ name: "secondaryLabel", type: "string" }),
      defineField({ name: "video", type: "file", options: { accept: "video/*" } }),
      defineField({ name: "poster", type: "image", options: { hotspot: true } }),
    ] }),
    defineField({ name: "clients", title: "Client logos", type: "array", of: [defineArrayMember({ type: "object", fields: [
      defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
      defineField({ name: "logo", type: "image" }),
    ], preview: { select: { title: "name", media: "logo" } } })] }),
    defineField({ name: "projects", title: "Projects", type: "array", of: [defineArrayMember({ type: "object", fields: [
      defineField({ name: "number", type: "string" }),
      defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
      defineField({ name: "client", type: "string" }),
      defineField({ name: "discipline", type: "string" }),
      defineField({ name: "featured", type: "boolean", initialValue: false }),
      defineField({ name: "shape", type: "string", options: { list: ["landscape", "portrait"], layout: "radio" }, initialValue: "landscape" }),
      defineField({ name: "video", type: "file", options: { accept: "video/*" }, validation: (rule) => rule.required() }),
      defineField({ name: "poster", type: "image", options: { hotspot: true } }),
      defineField({ name: "role", type: "string" }),
      defineField({ name: "brief", type: "text", rows: 3 }),
      defineField({ name: "deliverables", type: "string" }),
      defineField({ name: "timeline", type: "string" }),
      defineField({ name: "result", type: "text", rows: 2 }),
    ], preview: { select: { title: "title", subtitle: "discipline", media: "poster" } } })] }),
    defineField({ name: "services", type: "array", of: [defineArrayMember({ type: "object", fields: [
      defineField({ name: "number", type: "string" }), defineField({ name: "title", type: "string" }), defineField({ name: "description", type: "text", rows: 2 }),
    ], preview: { select: { title: "title", subtitle: "description" } } })] }),
    defineField({ name: "testimonials", type: "array", description: "Publish only genuine, approved client quotes.", of: [defineArrayMember({ type: "object", fields: [
      defineField({ name: "quote", type: "text", rows: 4 }), defineField({ name: "name", type: "string" }), defineField({ name: "role", type: "string" }), defineField({ name: "company", type: "string" }),
    ], preview: { select: { title: "name", subtitle: "company" } } })] }),
    defineField({ name: "about", type: "object", fields: [
      defineField({ name: "kicker", type: "string" }), defineField({ name: "title", type: "string" }), defineField({ name: "lead", type: "text", rows: 3 }), defineField({ name: "body", type: "text", rows: 4 }), defineField({ name: "portrait", type: "image", options: { hotspot: true } }), defineField({ name: "availability", type: "array", of: [{ type: "string" }] }),
    ] }),
    defineField({ name: "contact", type: "object", fields: [
      defineField({ name: "email", type: "string" }), link("instagram", "Instagram URL"), link("linkedin", "LinkedIn URL"),
    ] }),
    defineField({ name: "seo", type: "object", fields: [
      defineField({ name: "title", type: "string" }), defineField({ name: "description", type: "text", rows: 3 }), defineField({ name: "domain", type: "url", description: "Final value: https://rahulkotak.com" }),
    ] }),
  ],
  preview: { prepare: () => ({ title: "Rahul Kotak portfolio" }) },
});
