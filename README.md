# Digimunk

Digimunk is a modern frontend website built with React, TypeScript, and Vite, designed to deliver a fast, polished user experience with smooth scrolling and interactive UI sections. This repository contains only the website frontend and can be run locally for development or built for static hosting.

## Prerequisites

Install the following before setup:

- Node.js 20+
- npm (comes with Node.js)

## Setup

1. Clone the repository:

   ```bash
   git clone <your-repo-url>
   cd digimunk
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the app at `http://localhost:5173`.

## Deploy

A typical production deployment flow:

1. Build the app:

   ```bash
   npm run build
   ```

2. Validate the production build locally:

   ```bash
   npm run preview
   ```

3. Deploy the generated build artifacts to your hosting platform (for example Vercel, Netlify, GitHub Pages, AWS, or Docker/Kubernetes).

## Build Output

When you run `npm run build`, Vite generates a `dist/` directory at the project root.

Typical `dist/` contents:

- `dist/index.html` (entry HTML file)
- `dist/assets/*` (bundled JavaScript, CSS, fonts, images, and other static assets with hashed filenames for cache busting)
- `dist/vite.svg` or other copied public files (if present in `public/`)
