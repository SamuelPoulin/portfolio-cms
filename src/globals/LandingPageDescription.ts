import { GlobalConfig } from 'payload'

export const LandingPageDescription: GlobalConfig = {
  slug: 'landing-page-description',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'description',
      type: 'text',
    },
  ],
}
