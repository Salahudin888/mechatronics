// Define the Projects collection for managing department projects
import type { CollectionConfig } from "payload";

export const Projects: CollectionConfig = {
  slug: "projects",

  // Display project titles in the Payload Admin dashboard
  admin: {
    useAsTitle: "title",
  },

  // Allow public viewing and restrict management to logged-in admins
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },

  fields: [// Store the project name
{
  name: "title",
  type: "text",
  required: true,
},// Store the student group responsible for the project
{
  name: "group",
  type: "text",
  required: true,
},// Store the academic year of the project
{
  name: "year",
  type: "number",
  required: true,
},// Store a description of the project
{
  name: "description",
  type: "textarea",
  required: true,
},// Connect each project to an uploaded image in Media
{
  name: "image",
  type: "upload",
  relationTo: "media",
  required: true,
},// Connect each project to its downloadable ZIP file in Media
{
  name: "zipFile",
  type: "upload",
  relationTo: "media",
  required: true,
},

],
};