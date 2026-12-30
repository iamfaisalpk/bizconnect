This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Sharing a business QR code

Open Dashboard → QR Code in the browser containing the business and select **Publish profile**. Download a new QR after changing the slug, server address or deployment. Old browser-only codes have no publication ID.

- For local testing run `npm run dev -- --hostname 0.0.0.0`. Keep the phone on the same Wi-Fi and allow the dev server on your private network. Local snapshots are stored in the ignored `.bizconnect/` directory.
- On Vercel, connect Upstash Redis and set server-only `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` (or `KV_REST_API_URL` and `KV_REST_API_TOKEN`). Redeploy, then publish from the public production domain. The phone needs access to that deployment. Local accounts and drafts do not transfer to another domain.
- The browser stores the private edit key. Hide the profile and wait for the update before deleting browser data. Anyone with the public link can read the published details. This demo allows anonymous creation of records. Add authenticated publishing and abuse limits before opening registration to untrusted users.
