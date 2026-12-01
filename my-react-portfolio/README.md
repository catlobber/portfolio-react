# Darryl Eason Portfolio

This portfolio is built with React and Next.js App Router. The original static
site’s content and styling have been migrated into reusable React navigation
and individual routes.

## Routes

- `/` — Home
- `/projects` — Projects
- `/experience` — Experience and coursework
- `/awards` — Awards and accomplishments
- `/skills` — Skills
- `/contact` — Contact details and form
- `/interests` — Personal interests

## Development

From this directory, install dependencies and start the development server:

```bash
npm install
npm run dev
```

Run the lint check and production build with:

```bash
npm run lint
npm run build
```

The contact form validates submissions in the browser and sends them to
`POST /api/contact`. The endpoint validates each field again and saves the name,
email, topic, and message to the Prisma `Form` table.

Set `DATABASE_URL` to your PostgreSQL connection string in Vercel's project
environment variables. Vercel runs `prisma migrate deploy` during its build;
the same variable is required when running that deployment build locally.
