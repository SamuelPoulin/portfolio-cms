import { GlobalConfig } from 'payload'

export const HeaderAlert: GlobalConfig = {
  slug: 'header-alert',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alert',
      type: 'text',
    },
    {
      name: 'emojiLeft',
      type: 'text',
    },
    {
      name: 'emojiRight',
      type: 'text',
    },
  ],
}
