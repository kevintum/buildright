import { CollectionConfig } from 'payload';
import React from 'react';

// Custom Cell component to display thumbnail in list view
const FeaturedImageCell = ({ data }: { data: any }) => {
  if (data && typeof data === 'object' && 'url' in data) {
    return (
      <img
        src={data.url as string}
        alt="Thumbnail"
        style={{ width: '60px', height: 'auto', objectFit: 'cover' }}
      />
    );
  }
  return <span>No Image</span>;
};

const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'title',
  },
  access: {
    read: () => true,  // Public read access
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'featuredImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: {
        components: {
          Cell: FeaturedImageCell as any,  // <-- Cast to 'any' to fix Payload type strictness
        },
      },
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'location',
      type: 'text',
    },
    {
      name: 'completedDate',
      type: 'date',
    },
    {
      name: 'category',
      type: 'select',
      options: ['Residential', 'Commercial', 'Industrial'],
    },
  ],

  hooks: {
    afterRead: [
      async ({ doc, req }) => {
        if (doc.featuredImage && typeof doc.featuredImage === 'string') {
          const media = await req.payload.findByID({
            collection: 'media',
            id: doc.featuredImage,
          });
          doc.featuredImage = media;
        }
        return doc;
      },
    ],
  },
};

export default Projects;
