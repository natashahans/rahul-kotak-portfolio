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
  "footerHeading": "Footer · Contact heading",
  "backToTop": "Footer · Back-to-top link"
};

const link = (name: string, title: string) => defineField({ name, title, type: "url", validation: (rule) => rule.uri({ allowRelative: true, scheme: ["http", "https", "mailto"] }) });

export const siteContentType = defineType({
  name: "siteContent",
  title: "Portfolio content",
  type: "document",
  groups: [
    { name: "hero", title: "Opening reel", default: true },
    { name: "work", title: "Films" },
    { name: "logos", title: "Client logos" },
    { name: "services", title: "Services" },
    { name: "reviews", title: "Reviews" },
    { name: "about", title: "About & contact" },
    { name: "settings", title: "Navigation & settings" },
  ],
  fields: [
    defineField({ group: ["settings", "logos", "services", "reviews", "work", "about"], name: "copy", title: "Headings, labels and navigation", type: "object", options: { collapsible: true, collapsed: true },
      description: "Edit the menu, headings, captions and links shown on the homepage. Empty fields use the website defaults.",
      fields: (Object.keys(copyLabels) as Array<keyof typeof defaultPageCopy>).map(name =>
        defineField({ name, title: copyLabels[name], type: "string", initialValue: defaultPageCopy[name], placeholder: defaultPageCopy[name] })),
    }),
    defineField({ group: "settings", name: "wordmark", title: "Header and footer logo", type: "image" }),
    defineField({ name: "announcement", title: "Announcement bar", hidden: true, type: "string" }),
    defineField({ group: "hero", name: "hero", title: "Opening section", type: "object", fieldsets: [
      { name: "desktop", title: "Desktop · landscape" },
      { name: "mobile", title: "Mobile · portrait" },
    ], fields: [
      defineField({ name: "eyebrow", title: "Small line above the headline", type: "string" }),
      defineField({ name: "title", type: "string" }),
      defineField({ name: "description", type: "text", rows: 2 }),
      defineField({ name: "primaryLabel", title: "Navigation contact button label", type: "string", initialValue: "Get in touch" }),
      link("primaryUrl", "Navigation contact button destination"),
      defineField({ name: "video", title: "Wide hero video", fieldset: "desktop", type: "file", options: { accept: "video/*" } }),
      defineField({ name: "poster", fieldset: "desktop", title: "Desktop hero cover", type: "image", description: "A wide image (16:9 works well) shown while the reel loads. Leave empty for the built-in desktop cover." }),
      defineField({ name: "mobileVideo", title: "Vertical hero video", fieldset: "mobile", type: "file", options: { accept: "video/*" }, description: "Upload a 9:16 reel for portrait screens. Leave empty to use the desktop upload." }),
      defineField({ name: "mobilePoster", fieldset: "mobile", title: "Mobile hero cover", type: "image", description: "An upright image (9:16 works well) for phones. Leave empty for the built-in mobile cover." }),
    ] }),
    defineField({
      group: "logos", name: "clients", title: "Client logos", type: "array",
      description: "Add a client, upload or select a logo, then publish. Use a dark logo on a transparent background for the white page.",
      of: [defineArrayMember({
        type: "object", title: "Client",
        fields: [
          defineField({ name: "logo", title: "Logo", type: "image" }),
          defineField({ name: "name", title: "Client name", type: "string",
            description: "Used for screen readers and shown as text when there is no image. Defaults to the uploaded filename." }),
        ],
        validation: rule => rule.custom(value => {
          const client = value as { name?: string; logo?: { asset?: { _ref?: string } } } | undefined;
          return Boolean(client?.name?.trim() || client?.logo?.asset?._ref) || "Upload a logo or enter a client name.";
        }),
        preview: {
          select: { name: "name", filename: "logo.asset.originalFilename", media: "logo" },
          prepare: ({ name, filename, media }) => ({ title: name?.trim() || filename || "New client", media }),
        },
      })],
    }),
    defineField({ group: "work", name: "projects", title: "Projects", type: "array",
      validation: rule => rule.custom(projects => {
        const featured = projects?.filter(project => (project as { featured?: boolean }).featured).length ?? 0;
        if (!featured) return "Select at least one featured film to display in Selected Films.";
        return featured <= 5 || "Only the first five featured films appear. Reorder the list or uncheck extras.";
      }).warning(),
      of: [defineArrayMember({ type: "object", fields: [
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
    defineField({
      group: "services", name: "services", title: "Services", type: "array",
      description: "Open a service to edit its text or photo. Drag to reorder. Numbers follow the list order. Edit the section heading and closing note above.",
      of: [defineArrayMember({
        type: "object", title: "Service",
        fields: [
          defineField({ name: "number", type: "string", hidden: true }),
          defineField({ name: "title", title: "Service name", type: "string", validation: rule => rule.required() }),
          defineField({ name: "description", type: "text", rows: 3 }),
          defineField({ name: "still", title: "Service photo", type: "image",
            description: "Shown on hover on desktop and beside the service on mobile." }),
        ],
        preview: { select: { title: "title", subtitle: "description", media: "still" } },
      })],
    }),
    defineField({ group: "reviews", name: "testimonials", type: "array", description: "Publish only genuine, approved client quotes.", of: [defineArrayMember({ type: "object", fields: [
      defineField({ name: "quote", type: "text", rows: 4, validation: rule => rule.required() }), defineField({ name: "name", type: "string" }), defineField({ name: "role", type: "string" }), defineField({ name: "company", type: "string" }),
    ], preview: { select: { title: "name", subtitle: "company" } } })] }),
    defineField({ group: "about", name: "about", type: "object", fields: [
      defineField({ name: "kicker", type: "string" }), defineField({ name: "title", type: "string" }), defineField({ name: "lead", type: "text", rows: 3 }), defineField({ name: "body", type: "text", rows: 4 }), defineField({ name: "portrait", type: "image", options: { hotspot: true } }), defineField({ name: "availability", type: "array", of: [{ type: "string" }] }),
    ] }),
    defineField({ group: "about", name: "contact", type: "object", fields: [
      defineField({ name: "email", type: "string", validation: rule => rule.email() }), link("instagram", "Instagram URL"), link("linkedin", "LinkedIn URL"),
    ] }),
    defineField({ group: "settings", name: "seo", type: "object", fields: [
      defineField({ name: "title", type: "string" }), defineField({ name: "description", type: "text", rows: 3 }), defineField({ name: "domain", type: "url", description: "Final value: https://rahulkotak.com" }),
    ] }),
  ],
  preview: { prepare: () => ({ title: "Rahul Kotak portfolio" }) },
});
