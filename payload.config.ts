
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
import { s3Storage } from '@payloadcms/storage-s3'

export default buildConfig({
 plugins: [
  s3Storage({
    collections: {
      media:  {
    disableLocalStorage: true,
  },
    },
    bucket: process.env.S3_BUCKET!,
    config: {
      endpoint: process.env.AWS_ENDPOINT_URL_S3,
      region: process.env.AWS_REGION,
      credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
      },
    },
  }),
],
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
