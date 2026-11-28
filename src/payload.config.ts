// storage-adapter-import-placeholder
import { postgresAdapter } from '@payloadcms/db-postgres';
import { payloadCloudPlugin } from '@payloadcms/payload-cloud';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import path from 'path';
import { buildConfig } from 'payload';
import { fileURLToPath } from 'url';
import sharp from 'sharp';
import { seoPlugin } from '@payloadcms/plugin-seo';
import { s3Storage } from '@payloadcms/storage-s3';
import { mcpPlugin } from '@payloadcms/plugin-mcp';
import { adminOnly } from './access/roles';
import { Users, Media, BlogInner, DemoBooking, ServicePages } from './collections';
import { Contact, Homepage, Services, BlogHome, Academy } from './globals';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

// Determine if S3 storage plugin should be enabled (only for local development)
const isLocalHost = process.env.ISLOCALHOST === 'true';
const config = buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },

  // 🌟 ADD CORS HERE
  cors: ['http://localhost:3000', '*.vercel.app', 'https://www.wizgrowth.com'],
  // 🌟 END CORS

  collections: [Users, Media, DemoBooking, BlogInner, ServicePages],
  globals: [Contact, Homepage, Services, BlogHome, Academy],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    push: false,
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),
  sharp,
  plugins: [
    payloadCloudPlugin(),

    seoPlugin({
      collections: ['blogInner', 'servicePages'],
      globals: ['homepage', 'contact', 'services', 'blog-home', 'academy'],
      uploadsCollection: 'media',
      generateTitle: ({ doc }) => doc.title,
      generateDescription: ({ doc }) => doc.plainText,
      generateImage: ({ doc }) => doc?.image,
      generateURL: ({ doc, collectionSlug }) =>
        `https://example.com/${collectionSlug}/${doc?.slug}`,
      tabbedUI: true,
      fields: ({ defaultFields }) => [
        ...defaultFields,
        {
          name: 'keywords',
          label: 'Keywords',
          type: 'text',
        },
        {
          name: 'metaRobots',
          label: 'Meta Robots',
          type: 'text',
        },
        {
          name: 'schema',
          label: 'Schema',
          type: 'json',
        },
        {
          name: 'canonicalUrl',
          label: 'Canonical URL',
          type: 'text',
        },
        {
          name: 'metaSocial',
          label: 'Meta Social',
          type: 'array',
          admin: {
            initCollapsed: true,
          },
          fields: [
            {
              labal: 'Platform',
              name: 'platform',
              type: 'select',
              required: true,
              options: [
                { label: 'Facebook', value: 'facebook' },
                { label: 'Twitter', value: 'twitter' },
              ],
            },

            {
              label: 'Title',
              name: 'ogTitle',
              type: 'text',
            },
            {
              label: 'Description',
              name: 'ogDescription',
              type: 'textarea',
            },
            {
              label: 'Image',
              name: 'ogImage',
              type: 'upload',
              relationTo: 'media',
            },
          ],
        },
      ],
    }),

    // The MCP server (`/api/mcp`): lets an MCP client such as Claude Code read and edit content. It is guarded by
    // API keys made in the admin panel (collection "MCP API Keys"), each key can switch these capabilities off,
    // and a key acts as the user it belongs to, so the collections' own access rules still apply. Left out on
    // purpose: `users` (it holds people's details) and every delete; bookings are read only.
    mcpPlugin({
      // Only an admin may see, make or delete an API key.
      overrideApiKeyCollection: (collection) => ({
        ...collection,
        access: {
          ...collection.access,
          read: adminOnly,
          create: adminOnly,
          update: adminOnly,
          delete: adminOnly,
        },
      }),
      collections: {
        blogInner: {
          description:
            'Blog articles: title, standfirst, categories, rich-text body, FAQs, SEO fields.',
          enabled: { find: true, create: true, update: true, delete: false },
        },
        servicePages: {
          description: 'The service pages: their SEO fields and CMS content.',
          enabled: { find: true, update: true, create: false, delete: false },
        },
        media: {
          description: 'Uploaded images and files (read only).',
          enabled: { find: true, create: false, update: false, delete: false },
        },
        // People's details: a key gets any of this only when its owner ticks it. Create, update and delete are on so
        // bookings can be tested through MCP (the collection has no hooks, so nothing is emailed or sent).
        demobooking: {
          description: 'Demo and growth-call bookings made on the contact page.',
          enabled: { find: true, create: true, update: true, delete: true },
        },
      },
      globals: {
        homepage: {
          description: 'The home page content and SEO.',
          enabled: { find: true, update: true },
        },
        contact: {
          description: 'The contact page content and SEO.',
          enabled: { find: true, update: true },
        },
        services: { description: 'The services hub SEO.', enabled: { find: true, update: true } },
        'blog-home': {
          description: 'The blog index page content and SEO.',
          enabled: { find: true, update: true },
        },
        academy: { description: 'The academy hub SEO.', enabled: { find: true, update: true } },
      },
    }),

    s3Storage({
      collections: {
        media: {
          prefix: 'media',
        },
      },
      bucket: `${process.env.S3_BUCKET || ''}`,
      config: {
        forcePathStyle: true,
        credentials: {
          accessKeyId: `${process.env.S3_ACCESS_KEY_ID || ''}`,
          secretAccessKey: `${process.env.S3_SECRET_ACCESS_KEY || ''}`,
        },
        region: process.env.S3_REGION || '',
        endpoint: process.env.S3_ENDPOINT || '',
      },
      enabled: !isLocalHost,
    }),
  ],
});

// The site serves every URL with a trailing slash (`trailingSlash: true` in next.config.mjs), so a request to
// `/api/mcp` arrives as `/api/mcp/`, and the MCP handler only answers the path without the slash (it answered 404).
// So the finished config's MCP endpoints drop the slash from the URL before the handler sees it.
export default config.then((resolved) => {
  resolved.endpoints = resolved.endpoints.map((endpoint) =>
    endpoint.path === '/mcp'
      ? {
          ...endpoint,
          handler: (req) => {
            if (req.url) {
              Object.defineProperty(req, 'url', {
                value: req.url.replace(/\/+(\?|$)/, '$1'),
                configurable: true,
              });
            }
            return endpoint.handler(req);
          },
        }
      : endpoint,
  ) as typeof resolved.endpoints;
  return resolved;
});
