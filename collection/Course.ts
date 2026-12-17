
// Define the Courses collection for managing curriculum courses in Payload
import type { CollectionConfig } from 'payload'

export const Courses: CollectionConfig = {
  slug: 'courses',

  admin: {
    useAsTitle: 'title',
  },

  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },

  fields: [
    {
      name: 'year',
      type: 'number',
      required: true,
      min: 1,
      max: 5,
    },
    {
      name: 'semester',
      type: 'number',
      required: true,
      min: 1,
      max: 2,
    },
    {
      name: 'code',
      type: 'text',
      required: true,
    },
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'lecture',
      type: 'text',
    },
    {
      name: 'tutorial',
      type: 'text',
    },
    {
      name: 'lab',
      type: 'text',
    },
    {
      name: 'hours',
      type: 'text',
    },
    {
      name: 'credit',
      type: 'text',
    },
    {
      name: 'ects',
      type: 'text',
    },
    {
      name: 'prerequisite',
      type: 'text',
    },
    {
      name: 'category',
      type: 'text',
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
    },
 // Store flexible course details such as objectives, outlines, textbooks, and references
  {
    name: 'detail',
    type: 'json',
  },
  ],
}
