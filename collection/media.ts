// Define the Media collection for uploading staff profile photos
import type { CollectionConfig } from 'payload'
// Import the Staff collection

export const Media: CollectionConfig = {
  slug: 'media',

 // Allow project images and downloadable ZIP archives
 upload: {
   mimeTypes: [
    'image/*',
    'application/zip',
    'application/x-zip-compressed',
  ],
},

  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },

  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
}