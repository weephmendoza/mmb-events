# MMB Events website (Astro)

Static single-page site built from the MMB Events company profile.

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs the static site to ./dist
npm run preview  # serve ./dist locally
```

Requires Node 22.23.4 or newer (see `engines` in package.json).

## Where things live

| Path | What it holds |
| --- | --- |
| `src/data/site.ts` | All copy: contact details, services, team bios, client list, values. Edit text here. |
| `src/styles/global.css` | Design tokens (copper and grey palette from the profile), reset, shared classes. |
| `src/components/` | One component per section: Hero, About, Values, Services, Clients, Team, WhyChoose, Contact. |
| `src/scripts/app.ts` | Sticky-header state, mobile menu, scroll spy, enquiry form. |
| `src/assets/photos`, `src/assets/logos` | Images cropped from the profile PDF. Replace with originals for sharper results. |

## Notes

- The enquiry form has no server. It opens the visitor's email app with a filled-in message to `contact@mmb-events.com`. To receive submissions directly, point the form at a service such as Formspree or Netlify Forms.
- Set the real domain in `astro.config.mjs` (`site`) so canonical and Open Graph URLs are correct.
- Fonts are self-hosted through Fontsource (Montserrat, Lato, Bodoni Moda); nothing loads from Google.
