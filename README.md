# INTERACTUP 2.0

An interactive youth innovation concept connecting people with skills, communities, project ideas and opportunity pathways.

**Project idea and lead:** Soumee Maity

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev -- --port 3001
```

Open [http://localhost:3001](http://localhost:3001). The alternate port avoids conflicts with other local projects that use port 3000.

## Deploy to GitHub Pages

Pushing to `main` automatically builds and deploys the static site to [interactup-2 on GitHub Pages](https://soumee007.github.io/interactup-2/). In the repository's **Settings → Pages**, set the build and deployment source to **GitHub Actions**. The first deployment runs the workflow in `.github/workflows/deploy-pages.yml`.

The GitHub Pages build uses a project subpath; local development keeps the root URL shown above.

## Main routes

- `/` — project landing page and interactive 3D world preview
- `/about` — project vision and concept lead
- `/programs` — filterable learning and development pathways
- `/opportunities` — searchable, illustrative opportunity pathways
- `/community` — searchable community concepts
- `/contact` — local message preview and copy workflow
- `/nexus` — five-world 3D explorer, opportunity graph, NEX companion and concept workspace

## Validation

```bash
npm run lint
npm run build
```

## Prototype limitations

This is a front-end concept prototype. Opportunity, program, event and community entries are illustrative, not verified or live listings. Saved interests and plans are local UI state. The contact form prepares a message in the browser but does not send it to a server. NEX uses scripted demo guidance; no AI service, account system, database, event registration or project submission backend is connected.
