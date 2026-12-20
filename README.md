# BRAINT Packaging Solutions

A responsive company website for BRAINT Packaging Solutions, built with Next.js, TypeScript, and Tailwind CSS. It presents the company, packaging machines, industries served, worldwide presence, and an enquiry form.

## Features

- Homepage hero with background image
- Industries served and global presence sections
- Product listing and individual product pages
- Enquiry form with an API route
- Responsive navigation and footer
- Metadata, sitemap, and robots configuration

## Requirements

- Node.js 18.18 or later
- npm

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local environment file:

   ```bash
   Copy-Item .env.example .env.local
   ```

   Set the values in `.env.local` for your deployment. `SITE_URL` should be the public site URL. The enquiry email settings use Resend (`RESEND_API_KEY`, `MAIL_TO`, and `MAIL_FROM`).

3. Start the development server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Available scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm start` — serve the production build

## Project structure

```text
app/                 App Router pages, API route, metadata, and global styles
components/          Shared UI and homepage sections
lib/                 Site and product data
public/images/       Website images
```

## Deployment

Build the site with `npm run build`, then deploy it to a hosting provider that supports Next.js. Configure the environment variables from `.env.example` in the hosting provider before using the enquiry form.