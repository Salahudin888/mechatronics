
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import sharp from 'sharp'
// Import the Media collection
import { Media } from './collection/media'
// Import the Staff collection
import { Staff } from './collection/staff'
import { Courses } from './collection/Course'
import { Projects } from './collection/Projects'


export default buildConfig({
  // Connect the admin panel to the users collection
  admin: {
    user: 'users',
  },

  // Create the collection used for administrator authentication
  collections: [
    {
      slug: 'users',
      auth: true,
      access: {
         create: () => false, // Prevent creating additional accounts
         read: ({ req: { user } }) => Boolean(user),
         update: ({ req: { user } }) => Boolean(user),
         delete: () => false, // Prevent deleting the administrator
           },
      fields: [],
    },
    Media,
    Staff,
    Courses,
    Projects,
  ],

  // Configure the rich-text editor
  editor: lexicalEditor(),

  // Read the secret from the environment file
  secret: process.env.PAYLOAD_SECRET || '',

  // Connect Payload to PostgreSQL
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),

  // Enable image processing
  sharp,
})
