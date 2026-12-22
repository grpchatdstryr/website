# nathanpatrick.net

my portfolio site. astro + markdown, no database, no server code, three small scripts (theme, search, contact).

## run it

```sh
npm install
npm run dev        # http://localhost:4321
```

| command | what it does |
|---|---|
| `npm run check` | builds, then looks for dead links, missing alt text and anything the security headers would block |
| `npm run prelaunch` | same, but fails while anything is still marked "to fill in" |
| `npm run preview:artifact` | packs the site into `dist-artifact/` for testing in claude |

needs node 22.23.4 or newer.

## change things

| i want to | edit |
|---|---|
| add a project | new file in `src/content/projects/`, picture in `public/img/` |
| edit a job | `src/content/jobs/` |
| draw a small picture for a project | `src/components/Thumb.astro` (no drawing = it uses the screenshot) |
| add a cert | `src/content/certs.yaml` |
| add a tool | `src/content/tools.yaml` |
| change tags or their icons | `src/data/tags.ts` |
| change links or the email address | `src/data/site.ts` |
| edit hobbies | `src/data/hobbies.ts` |
| change what search finds | `src/pages/search-index.js.ts` (projects, jobs, certs and tools join by themselves) |
| change colors | top of `src/styles/site.css` |

## update the resume

the pdf is made from the `/resume/` page, which reads the same files as the site, so dates always match.
after changing a job, cert or tool: `npm run dev`, open http://localhost:4321/resume/ in chrome,
print, save as pdf over `public/nathan-patrick-resume.pdf`. turn off "headers and footers".

## deploy (cloudflare workers)

cloudflare builds and deploys on every push to `main`.

- build command: `npm run check` while testing. switch to `npm run prelaunch` for the real domain (an unfinished site refuses to deploy)
- deploy command: `npx wrangler deploy`
- `wrangler.jsonc` says what to serve. its `name` must match the project name in cloudflare
- node version comes from `.node-version`
- `public/_headers` holds the security headers, `public/_redirects` sends old addresses to new pages

font: atkinson hyperlegible next (sil open font license). icons: lucide (isc).
