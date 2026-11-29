<div align="center">

<img src="public/favicon.svg" alt="Everyday Flavours logo" width="72" />

# Everyday Flavours

**Discover. Cook. Enjoy.**

A full-stack recipe discovery experience for exploring international cuisines, finding inspiration for everyday meals, and building a personal recipe collection.

[![Live demo](https://img.shields.io/badge/Live_Demo-Everyday_Flavours-EA580C?style=for-the-badge&logo=vercel&logoColor=white)](https://everyday-flavours.vercel.app/)
[![Backend](https://img.shields.io/badge/Backend-API-181717?style=for-the-badge&logo=github)](https://github.com/MinThantMaung/Food-Recipe-api)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-5-FF4154?logo=reactquery&logoColor=white)

[Explore recipes](https://everyday-flavours.vercel.app/recipes) · [Browse cuisines](https://everyday-flavours.vercel.app/cuisines) · [Backend repository](https://github.com/MinThantMaung/Food-Recipe-api)

</div>

---

## Overview

Everyday Flavours is a personal full-stack project designed around a practical cooking experience. Users can explore recipes by cuisine, meal type, dietary preferences, and cooking time, then follow detailed instructions and save their favourites.

This repository contains the React frontend. Authentication, recipe data, and persistence are handled by a separately maintained Express API.

## Features

| Area | Capabilities |
| --- | --- |
| Recipe discovery | Search, filters, sorting, paginated browsing, cuisine and meal categories |
| Cooking experience | Ingredients, cooking times, ordered instructions, adjustable serving quantities |
| Personal collection | Save and remove favourite recipes after signing in |
| Community | Recipe ratings and reviews, including review creation, editing and deletion through API mutations |
| Authentication | Email registration, OTP verification, login, password recovery and Google sign-in |
| Account | Profile and account settings |
| User experience | Responsive layouts, form validation, skeleton loading and error feedback |
| Discoverability | SEO metadata, robots.txt, XML sitemap and Google Search Console verification |

## Engineering highlights

- **Feature-oriented React architecture:** separates page composition, feature components, API services and reusable UI.
- **Server-state management:** TanStack Query provides reusable query options, configurable caching, mutations and targeted cache invalidation.
- **Resilient requests:** Axios client with a 15-second timeout for user API requests; global query retry policy avoids retrying client errors and cancelled requests.
- **Route-level code splitting:** React Router lazy routes, loaders and actions support navigation and data workflows.
- **Authentication integration:** credentialed API requests support backend-managed authentication cookies.
- **Type-safe forms:** React Hook Form and Zod provide structured form validation.
- **Cloud image delivery:** recipe images are served through Amazon CloudFront.
- **Testing foundation:** Vitest and React Testing Library, with existing password validation tests.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, TypeScript, Vite |
| Styling & UI | Tailwind CSS 4, shadcn/ui, Lucide React |
| Routing | React Router 7 |
| Server state | TanStack Query 5 |
| Client state | Zustand |
| HTTP client | Axios |
| Forms & validation | React Hook Form, Zod |
| Testing | Vitest, React Testing Library, user-event |
| Backend integration | Node.js, Express REST API |
| Image infrastructure | Amazon S3, CloudFront |
| Frontend deployment | Vercel |

## Architecture

```mermaid
flowchart TD
    A[Browser] --> B[React SPA · Vercel]
    B --> C[React Router]
    B --> D[TanStack Query]
    B --> E[Zustand]
    D --> F[Axios]
    F --> G[Express REST API]
    G --> H[(Database)]
    B --> I[Amazon CloudFront]
    I --> J[Amazon S3]
    B --> K[Google OAuth]
```

The frontend separates remote API data from shared client state, while the backend owns authentication and persistent data. The application uses client-side rendering with a Vercel SPA fallback for nested routes.

## Project structure

```text
Food-recipe/
├── public/          # Favicon, robots.txt and sitemap.xml
├── src/
│   ├── api/         # Axios clients, query options and mutations
│   ├── assets/      # Application assets
│   ├── components/  # Shared UI components
│   ├── config/      # Site configuration
│   ├── data/        # Application data
│   ├── features/    # Feature-specific components
│   ├── lib/         # Shared utilities
│   ├── pages/       # Route-level pages
│   ├── router/      # Route loaders and actions
│   ├── test/        # Test setup and utilities
│   ├── type/        # TypeScript types
│   ├── utils/       # Application utilities
│   ├── routes.tsx   # Router configuration
│   └── main.tsx     # Application entry point
├── .env.sample
├── index.html
├── package.json
└── vercel.json
```

## Getting started

### 1. Clone and install

Use a Node.js release compatible with the installed Vite version and npm.

```bash
git clone https://github.com/MinThantMaung/Food-recipe.git
cd Food-recipe
npm ci
```

### 2. Configure environment variables

```bash
cp .env.sample .env
```

Configure the following browser-side variables:

```dotenv
VITE_API_URL=http://localhost:4000/api/v1
VITE_API_USER_URL=http://localhost:4000/api/v1
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_id
VITE_CDN_URL=https://your-cloudfront-domain.cloudfront.net
```

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | Authentication API base URL |
| `VITE_API_USER_URL` | User and recipe API base URL |
| `VITE_GOOGLE_CLIENT_ID` | Google OAuth client ID; required at startup |
| `VITE_CDN_URL` | CloudFront image delivery URL |

Adjust the base URLs to match your backend route configuration. The current sample file also includes Facebook configuration placeholders; they are not required by the application entry point.

> All `VITE_` variables are exposed to the browser. Never store database credentials, email API secrets or token-signing keys in frontend environment variables.

### 3. Start the application

```bash
npm run dev
```

Open the local URL printed by Vite. Start the [backend](https://github.com/MinThantMaung/Food-Recipe-api) separately and allow the frontend origin in its CORS configuration and Google OAuth settings.

### 4. Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run test` | Run Vitest in watch mode |
| `npm run test:run` | Run tests once |

## Deployment & SEO

The frontend is deployed on [Vercel](https://everyday-flavours.vercel.app/).

- Set production environment variables and configure credentialed CORS on the backend.
- Register the deployed origin in Google OAuth settings.
- Use the existing Vercel SPA rewrite configuration for direct navigation to nested routes.
- Rebuild after changing frontend environment variables.

The project includes [robots.txt](https://everyday-flavours.vercel.app/robots.txt) and an [XML sitemap](https://everyday-flavours.vercel.app/sitemap.xml). Google Search Console ownership has been verified and the sitemap submitted. Search indexing and recipe-level SEO are ongoing work.

## Roadmap

- [ ] Expand automated tests for authentication, saved recipes and account workflows.
- [ ] Refine mobile layouts, accessibility and error states.
- [ ] Add route-specific metadata and canonical URLs.
- [ ] Generate a dynamic sitemap for published recipes.
- [ ] Implement Recipe JSON-LD structured data.
- [ ] Develop an admin interface for recipe management.

## Author

**Min Thant Maung**

Software Engineer · Frontend & Full-Stack Development

[Portfolio](https://minthantmaung.vercel.app/) · [GitHub](https://github.com/MinThantMaung) · [LinkedIn](https://www.linkedin.com/in/min-thant-maung-2620411b3/)

## License

No license file is currently included. Contact the author for permission regarding reuse or redistribution.

---

<div align="center">

Built with curiosity, care, and a love of good food.

[Try Everyday Flavours](https://everyday-flavours.vercel.app/)

</div>
