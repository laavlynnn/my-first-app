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

1. Why do we await params in Next.js 16?
   - Params is the information from the page link. Next.js now gives it to you alittle late, not right away. So you have to tell your code to wait for it by writing await params. While your code waits, Next.js can already work on the other parts of the page that do not need the information. This makes the page show up faster. In a server component you write const { id } = await params.

2. When does loading.tsx show, and when does error.tsx show?
   - loading.tsx shows while the page is still waiting for somethinh, like data from a fetch. When the data is ready, the real page replaces it. error.tsx shows when something breaks while the page is loading or rendering, like a failed fetch.
  
3. Why must error.tsx start with "use client"?
   - error.tsx must start with the "use client" beacuse it has a "try again" button that needs a click action, and click actions only work in the browser. Writing "use client" at the top tells Next.js to run this file in the browser, so the button works.
