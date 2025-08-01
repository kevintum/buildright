import { GlobalConfig } from 'payload';

const SiteInfo: GlobalConfig = {
  slug: 'site-info',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'heroTitle',
      type: 'text',
      required: true,
    },
    {
      name: 'heroSubtitle',
      type: 'textarea',
    },
    {
      name: 'aboutText',
      type: 'textarea',
    },
  ],
};

export default SiteInfo;
