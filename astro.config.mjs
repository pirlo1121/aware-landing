import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  image: {
    remotePatterns: [
      { protocol: 'https', hostname: 'files-portoflio.s3.us-east-1.amazonaws.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
});
