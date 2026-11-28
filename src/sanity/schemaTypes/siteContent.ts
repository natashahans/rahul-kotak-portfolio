import { defaultPageCopy } from "../../lib/content";
import { defineArrayMember, defineField, defineType } from "sanity";

const copyLabels: Record<keyof typeof defaultPageCopy, string> = {
  "portfolioNav": "Navigation · Work link",
  "servicesNav": "Navigation · Services link",
  "testimonialsNav": "Navigation · Testimonials link",
  "aboutNav": "Navigation · About link",
  "clientsHeading": "Client logos · Heading",
  "workHeading": "Selected work · Main heading",
  "workHint": "Selected films · Supporting text",
  "workOutro": "Selected work · Closing note",
  "workContactLabel": "Selected work · Contact link",
  "servicesLabel": "Services · Small label",
  "servicesHeading": "Services · Main heading",
  "servicesNote": "Services · Closing note",
  "testimonialsLabel": "Testimonials · Small label",
  "testimonialsHeading": "Testimonials · Main heading",
  "portraitCaption": "About · Portrait caption",
  "instagramButton": "About · Instagram button",
  "backToTop": "Footer · Back-to-top link"
};

const link = (name: string, title: string) => defineField({ name, title, type: "url", validation: (rule) => rule.uri({ allowRelative: true, scheme: ["http", "https", "mailto"] }) });

export const siteContentType = defineType({
  name: "siteContent",
  title: "Portfolio content",
  type: "document",
  fields: [
    defineField({ name: "copy", title: "Navigation and section text", type: "object",
      description: "Edit the menu, headings, captions and links shown on the homepage. Empty fields use the website defaults.",
      fields: (Object.keys(copyLabels) as Array<keyof typeof defaultPageCopy>).map(name =>
        defineField({ name, title: copyLabels[name], type: "string", initialValue: defaultPageCopy[name], placeholder: defaultPageCopy[name] })),
    }),
    defineField({ name: "wordmark", title: "Header and footer logo", type: "image" }),
    defineField({ name: "announcement", title: "Announcement bar", hidden: true, type: "string" }),
    defineField({ name: "hero", title: "Hero", type: "object", fields: [
      defineField({ name: "eyebrow", type: "string" }),
      defineField({ name: "title", type: "string" }),
      defineField({ name: "description", type: "text", rows: 2 }),
      defineField({ name: "primaryLabel", title: "Navigation contact button label", type: "string", initialValue: "Get in touch" }),
      link("primaryUrl", "Navigation contact button destination"),
      defineField({ name: "video", type: "file", options: { accept: "video/*" } }),
      defineField({ name: "poster", title: "Desktop hero cover", type: "image", description: "A wide image (16:9 works well) shown while the reel loads. Leave empty for the built-in desktop cover." }),
      defineField({ name: "mobilePoster", title: "Mobile hero cover", type: "image", description: "An upright image (9:16 works well) for phones. Leave empty for the built-in mobile cover." }),
    ] }),
    defineField({ name: "clients", title: "Client logos", type: "array", of: [defineArrayMember({ type: "object", fields: [
      defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
      defineField({ name: "logo", type: "image" }),
    ], preview: { select: { title: "name", media: "logo" } } })] }),
    defineField({ name: "projects", title: "Projects", type: "array", of: [defineArrayMember({ type: "object", fields: [
      defineField({ name: "number", title: "Project number", type: "string", hidden: true }),
      defineField({ name: "title", title: "Project name", type: "string", validation: (rule) => rule.required() }),
      defineField({ name: "discipline", title: "Category / subtitle", type: "string", description: "The short line shown beside or beneath the project name." }),
      defineField({ name: "featured", title: "Show in featured films", type: "boolean", description: "Featured films appear in the large scrolling section. The first five featured projects appear in Studio order.", initialValue: false }),
      defineField({ hidden: true, name: "shape", title: "Card shape", type: "string", description: "Controls the layout in More Commercial Work.", options: { list: ["landscape", "portrait"], layout: "radio" }, initialValue: "landscape" }),
      defineField({ name: "video", title: "Video", type: "file", options: { accept: "video/*" }, validation: (rule) => rule.required() }),
      defineField({ name: "poster", title: "Cover image", type: "image", description: "Displayed before the video starts loading or playing.", options: { hotspot: true } }),
      defineField({ name: "client", type: "string", hidden: true, readOnly: true }),
      defineField({ name: "role", type: "string", hidden: true, readOnly: true }),
      defineField({ name: "brief", type: "text", hidden: true, readOnly: true }),
      defineField({ name: "deliverables", type: "string", hidden: true, readOnly: true }),
      defineField({ name: "timeline", type: "string", hidden: true, readOnly: true }),
      defineField({ name: "result", type: "text", hidden: true, readOnly: true }),
    ], preview: { select: { title: "title", subtitle: "discipline", media: "poster" } } })] }),
    defineField({ name: "services", type: "array", of: [defineArrayMember({ type: "object", fields: [
      defineField({ name: "number", type: "string" }), defineField({ name: "title", type: "string" }), defineField({ name: "description", type: "text", rows: 2 }),
      defineField({ name: "still", title: "Service hover image", type: "image" }),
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
