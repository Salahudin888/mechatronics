
// Define the Staff collection for managing department staff profiles
import type { CollectionConfig } from 'payload'

export const Staff: CollectionConfig = {
  slug: 'staff',

  // Display staff names in the admin dashboard
  admin: {
    useAsTitle: 'name',
  },

  // Allow public viewing but restrict management to logged-in administrators
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },

  // Fields matching the existing frontend staff data
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'position',
      type: 'text',
      required: true,
    },
    {
      name: 'specialization',
      type: 'text',
    },
    {
      name: 'email',
      type: 'email',
    },
    {
      name: 'phone',
      type: 'text',
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
