<h1 align="center"><a href="https://milesbb.tech">milesbb.tech</a> - Portfolio Website</h1>

<p align="center">React Portfolio Website - Miles Bailey-Braendgaard</p>

<a href="https://milesbb.tech" target="_blank" rel="noopener noreferrer" title="Click to visit my website!">
  <img width="1896" height="850" alt="portfolioscreenshot" src="https://github.com/user-attachments/assets/e0c35cca-1e9e-4c3f-b70e-95529c2ad6e3" />
</a>

<p align="center">No better way to find out how it looks than checking it out... 👀</p>

<p align="center"><a href="https://milesbb.tech">milesbb.tech</a></p>

<p align="center"><a href="https://www.linkedin.com/in/milesbaileybraendgaard/">LinkedIn</a></p>

## Stack

React 19 · TypeScript (strict) · Vite · Bootstrap 4 (hero only) · d3-geo for the generated route map

## Development

Requires Node 22 (see `.nvmrc`).

```sh
npm install
npm run dev        # local dev server with hot reload
npm run build      # type-check and build to ./build
npm run preview    # serve the production build locally
npm test           # unit tests (Vitest + Testing Library)
npm run lint       # ESLint
npm run format     # Prettier
npm run generate:map  # rebuild the route map from Natural Earth data
```

## Structure

```
src/
  content/      Copy and data: intro, stops, experience, skills, links. Edit these to update the site.
  components/   One folder per page section, each with its own CSS.
  hooks/        Scroll and viewport helpers.
  styles/       Global styles.
  assets/       Images and the CV PDF.
scripts/        Route map generator (country outlines, pins and animation timing).
public/         Files served as-is (favicons).
```
