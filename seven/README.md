# Seven properties

A standalone selection from [Omnya Lab](https://www.omnyalab.com/). The interactive projects use the original players, clips, photos, room panoramas, hotspot data and fonts. The gallery uses the studio's Astro project and work views.

## Open it

1. Extract the whole folder. Keep the folders together.
2. With [Node.js](https://nodejs.org/) installed, double-click `Start-Windows.cmd` on Windows or run `node preview.mjs --open` from this folder. The preview has no npm dependencies.
3. Choose a project in the grid. The terminal also prints a direct Alta Selva link. Use the browser back button to return from a tour. Press Ctrl+C in the terminal to stop the preview.

The server listens on the local computer only. The application uses absolute paths, JavaScript modules, JSON requests and video seeking, so it needs an HTTP server. Opening an HTML file from disk will not load the tours. To use another static server, set its document root to `site/` and enable MP4 byte ranges. For a fixed local port, set the PORT environment variable.

## What you can explore

| Project | Local path | Original interactions |
| --- | --- | --- |
| Alta Selva | `/demo/alta-selva/` | Pick a floor → Sky villas → 75. Open the living room and pool loggia. Choose Penthouse for the grand salon and L-shaped pool, or Arrival for three exterior details. |
| Marina Wave | `/demo/marina-wave/` | Pick a home → 504 or 506 → Walk inside. Explore the roof and street. |
| Casa Cresta | `/demo/casa-cresta/` | Pick a room, change levels and use Walk inside for the primary suite, living room and pool terrace. |
| Burj Al Waha | `/demo/burj-al-waha/` | Choose a floor and enter the Sky Diwan tour. Drag in the lounge, kitchen and suite. |
| Penthouse Dubai | `/work/penthouse-dubai/` | Eight gallery stills and two films. |
| Hygeia Grove | `/work/hygeia-grove/` | Twenty-three gallery stills and one film. The original asset folder is named `05_corfu_resort`. |
| The Townhall | `/work/the-townhall/` | Thirteen gallery stills and one film. |

On a phone, rotate to landscape for a tour. Some controls use a first tap for selection and a second to enter. The gallery has English, Italian and Arabic routes. The demos have the original English and Italian entries. Media for both desktop and mobile is local.

## Boundaries of the source

Alta Selva is a film-based canvas tour. The player maps polygons from `site/demo/alta-selva/a/forme.json` onto specific frames, connects views with forward and reverse clips, and uses WebGL for 180° room views. The original identifies the tower as 336 m and 92 levels. The included home interiors are the sky villa on floor 75 and the penthouse on floor 92. Other list entries have the same information or selection behavior as the studio version. There is no editable Alta Selva scene or per-floor interior set in the supplied source.

The booking, contact and WhatsApp links retain the studio's destinations. Studio pages outside the seven projects open on the original site. Review those destinations and obtain the necessary rights before any public use. No analytics, client downloads, order processing or other private services are needed for the local selection.

## Source and rebuilding

- [Original four demo releases](https://github.com/omnyalab/omnya-assets/tree/ecb51868fe6e438591e57268a97ee520dbd8b575/public/demo) from December 21, 2026. The standalone pages omit the optional center overlay. All four players and their media match the original files from that release.
- [Portfolio source](https://github.com/omnyalab/omnya-assets/tree/25cd365d300ca7843e2cb46724146185aebde207/src) from December 26, 2026. The gallery is limited to these seven entries and the next-project links cycle through the three portfolio pages. Studio logos, source credits and film title cards remain.
- [Editable project folder](https://github.com/Josidos/omnya-assets/tree/tower-originals/seven). The original site on the main branch is unchanged. This folder is independent of the site at the repository root.

The exported site already includes its generated pages. To edit the gallery in the GitHub source folder, use Node.js 22.12+ and run `npm ci`, then `npm run build` from `seven/`. This rebuilds the gallery from `src/` into `site/`. The tours are static files under `site/demo/`. The original Casa Cresta and Marina Wave pages share Alta Selva's fonts, so keep all four directories.
