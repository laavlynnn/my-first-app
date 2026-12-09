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

Assignment no.4

1. Why do we await params in Next.js 16?
   - Params is the information from the page link. Next.js now gives it to you alittle late, not right away. So you have to tell your code to wait for it by writing await params. While your code waits, Next.js can already work on the other parts of the page that do not need the information. This makes the page show up faster. In a server component you write const { id } = await params.

2. When does loading.tsx show, and when does error.tsx show?
   - loading.tsx shows while the page is still waiting for somethinh, like data from a fetch. When the data is ready, the real page replaces it. error.tsx shows when something breaks while the page is loading or rendering, like a failed fetch.
  
3. Why must error.tsx start with "use client"?
   - error.tsx must start with the "use client" beacuse it has a "try again" button that needs a click action, and click actions only work in the browser. Writing "use client" at the top tells Next.js to run this file in the browser, so the button works.

Assignment No.5

1. Which file has "use client", and why does it need it?
    -favorite-button.tsx has "use client". It uses useState and an onClick handler, which only work in the browser, so it has to be a Client Component.

2. Why does your project page not have "use client"?
    -The [slug] page only gets the project data and displays it, so it doesn't need state or click handlers. It stays a Server Component, which is the default in the App Router and sends less JavaScript to the browser.

3. What did the error say when you removed "use client"?
    -The error said that I was importing a module that depends on useState into a React Server Component, and that this API is only available in Client Components. To fix it, I had to mark the file with the "use client" directive.

4. If you refresh the page, does the button go back to "Add to favorites"? Why?
    -Yes, it goes back to "Add to favorites." The isFavorite state is stored only in the browser's memory, so a refresh resets it to false, and nothing is saved to localStorage or a database.


PERFORMANCE TASK

Performance Task - Searchable Projects Page

1. Which of your files are Client Components, and why?
   - `app/projects/project-search.tsx` and `app/projects/[slug]/favorite-button.tsx` have "use client". The search box needs useState and an onChange handler, and the favorite button needs useState and an onClick, and those only work in the browser. (`app/projects/error.tsx` also has it because of its Retry button.)

2. Why is your `/projects` page not a Client Component?
   - It only reads the project data and shows it, so it does not need state or click handlers. Keeping it on the server sends less JavaScript to the browser.

3. How does the list get from the server page to the search box?
   - The server page imports `projects` and passes it as a prop: `<ProjectSearch projects={projects} />`. The search box then filters that list using its own state.
