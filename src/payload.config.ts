import { postgresAdapter } from '@payloadcms/db-postgres'
import { mcpPlugin } from '@payloadcms/plugin-mcp'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Documents } from './collections/Documents'
import { Media } from './collections/Media'
import { Projects } from './collections/Projects'
import { Skills } from './collections/Skills'
import { Users } from './collections/Users'
import { migrations } from './migrations'
import { AboutMe } from './globals/AboutMe'
import { HeaderAlert } from './globals/HeaderAlert'
import { LandingPageDescription } from './globals/LandingPageDescription'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  serverURL: process.env.PAYLOAD_SERVER_URL,
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  routes: {
    admin: '/',
  },
  collections: [Users, Media, Documents, Projects, Skills],
  globals: [HeaderAlert, LandingPageDescription, AboutMe],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    prodMigrations: migrations,
  }),
  graphQL: {
    disableIntrospectionInProduction: false,
  },
  sharp,
  plugins: [
    mcpPlugin({
      collections: {
        projects: { enabled: true, description: 'Portfolio projects, ordered by rank' },
        skills: { enabled: true, description: 'Skills and technologies, linked from projects' },
        documents: { enabled: true, description: 'Uploaded documents such as a resume' },
        media: { enabled: true, description: 'Images used by projects and skills' },
      },
      globals: {
        'about-me': { enabled: true, description: 'About me section' },
        'header-alert': { enabled: true, description: 'Alert banner shown in the site header' },
        'landing-page-description': {
          enabled: true,
          description: 'Description text on the landing page',
        },
      },
    }),
    s3Storage({
      collections: {
        media: {
          prefix: 'media',
        },
        documents: {
          prefix: 'documents',
        },
      },
      bucket: process.env.S3_BUCKET!,
      config: {
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID!,
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY!,
        },
        region: process.env.S3_REGION,
      },
    }),
  ],
})
