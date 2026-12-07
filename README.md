# Vicky: Portfolio

Personal portfolio of **Victor Adebayo (Vicky)**, frontend developer.

**Live site:** https://vickyayoola-portfolio.vercel.app

## Tech stack

- React 19 and Vite
- Tailwind CSS v4 (theme colours in `src/index.css`)
- React Router
- Framer Motion (animations)
- n8n chat widget for the live AI assistant demo, loaded from a CDN only when it is opened

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Build the site into `dist/` |
| `npm run preview` | Serve the built site locally |
| `npm run lint` | Check the code with ESLint |

## Project structure

```
src/
  App.jsx            routes (Home, My Projects, Contact Me, 404)
  AppLayout.jsx      header, footer and scroll-to-top for every page
  data.js            the project list shown on Home and My Projects
  Pages/             full pages
  Sections/          sections of the home page
  Components/        shared pieces (header, nav, logo, live chat demo)
public/              images, icons and the link-preview image (og-image.jpg)
vercel.json          sends every route to index.html so deep links work
```

## Adding a project

Add an entry to the `projects` array in `src/data.js` and put its screenshot in `public/`
(WebP, about 1200px wide, keeps the page fast).
The first two projects in the list are the ones shown on the home page.

| Field | Meaning |
|---|---|
| `image`, `alt` | Screenshot path in `public/` and its description |
| `category` | Short title shown in orange |
| `description`, `tag` | Card text and technology tags |
| `link` | Live URL. Leave it `null` to show "In progress · not hosted yet" |
| `latest` | Highlights the arrow button |
| `demo` | Optional. An n8n chat webhook that adds a "Try it live" button |

### Live chat demos

A `demo` needs the n8n Chat Trigger's **Allowed Origins (CORS)** to include the site's domain,
and `http://localhost:5173` for local testing.

## Deployment

Hosted on Vercel. Pushing to `main` deploys the live site.
