# How 13 architectural and venue tours work

**Technical investigation · 27 December 2026**  
The Residence, Résidence II, Mansions on Fisher, four Watsi buildings, three Omnya Lab experiences and three Ascenta Studio venues

The accompanying Swisseroo preview uses fictional display names. This research keeps the original names for traceability.

## Executive summary

Two developer notes explain how particular shots were made. [Burj Al Ballur](https://github.com/omnyalab/omnya-assets/blob/ecb51868fe6e438591e57268a97ee520dbd8b575/public/demo/burj-al-ballur/index.html#L178-L202) identifies **seven Kling clips retrieved through Higgsfield** and describes how the editor joined them. [Ashdown Park](https://ashdown.ascentastudio.com/) documents additional crane frames in **Blender** and optical-flow measurements for scroll timing. Neither establishes a shared production toolchain for all 13 projects.

The most useful decision is where the visitor can stop. Give each stop a stable ID, an approved still and clickable regions. A movie or a sequence of frames connects two stops. A panoramic texture then lets the user look around. This keeps lighting, furniture and framing consistent while limiting free movement. Every new route costs additional production work and storage.

For an apartment with dozens of small objects, **reuse each approved view and reverse the same flight for the return**. In 21 comparisons across Résidence II and Watsi, every pair aligned at zero frame offset when reversed. This is a practical way to keep the same architecture in both directions.

## What the Watsi team disclosed about AI

Each of the four building definitions in the [published player](https://tower-explorer-ten.vercel.app/assets/index-Cnv_pQpt.js) includes English and Spanish disclosure text. These describe how the pictures were produced and which aspects are estimates.

- **The Landmark Reserve** uses AI bathroom illustrations and generates illustrative three-dimensional plans from existing plans.
- **Solenne** is a fictional building. The client credits Lynam Up Media for AI imagery and says that a single source render guided the day, night and panoramic views.
- **The Park Toreo** uses AI to improve interior images from one sample unit. It omits eight duplex penthouses from the first tower because the plans were unavailable. The 3D plans are derived from original plans.
- **Tres60 Hipódromo** takes the three visible towers from an eight-tower development, uses approximate floor and unit counts, and illustrates four room types with AI. The 3D plans use the original plans as input.

These statements establish AI use in specific images. They leave the model, prompts, image-to-video procedure and depth-conditioning method open. The inventory must therefore be treated as illustrative.

## Evidence and scope

- **Published** means the studio, source comments, client code or configuration states it. **Measured** means local inspection or testing. **Reconstructed** describes a way to produce a similar result.
- The core snapshot has 3,138 distinct file paths and 1,960,038,647 bytes. It includes 119 MP4s without audio, 2,799 dimension-checked raster images and 47 entrance data chunks. The optional venue media catalog is separate.
- The [source index](SOURCES.txt) groups the links. The manifests give core file URLs, sizes and SHA-256 values. Separate tables contain [video metadata](video-analysis.csv), [image dimensions](image-analysis.csv) and [frame comparisons](reversal.csv).
- Only Omnya could be tied to an original [public Git revision](https://github.com/omnyalab/omnya-assets/tree/ecb51868fe6e438591e57268a97ee520dbd8b575/public/demo). For the other ten projects the evidence comes from published browser files. I could not establish who authored the two Vercel residences.

## What each player does

### 01 · [The Residence](https://the-residence1.vercel.app/)

[Floor data](https://the-residence1.vercel.app/floors.config.js), [interior data](https://the-residence1.vercel.app/interior.config.js), [content](https://the-residence1.vercel.app/content.js) and the [plain JavaScript player](https://the-residence1.vercel.app/app.js) are separate. SVG paths overlay a façade in 2576 × 1438 coordinates. The façade has three sizes and three formats. Room targets use percentages. The lobby is informational. Five floor entries converge on the same living room, kitchen and bathroom sequence.

Eight moves comprise one intro, five entrances and two interior moves, each encoded twice. High-resolution stills take over at the destination. The player uses an armed touch selection, keyboard handling, a transition lock and tokens to ignore late callbacks. A loading indicator appears around 600 ms. A six-second stall watchdog and startup timers allow a still to take over if a clip fails. The lighter variant responds to small screens, data saving, slow connections and `?lite=1`. Return navigation can dissolve to a still.

### 02 · [Résidence II](https://theresidence2.vercel.app/)

The [React 18.3.1 client](https://theresidence2.vercel.app/assets/index-DNyPpxqG.js) has a Vite-style build and lazy-loads a [Three.js r170 panorama module](https://theresidence2.vercel.app/assets/Pano-y6IfHLBr.js). Intro → façade → flight → plan → panorama. Floors 1–3 share plan A and floor 4 has plan B. Two bedroom targets share a panorama. The published bedroom and living room JPEGs are 2912 × 1440.

A promise cache deduplicates downloads and produces blob URLs. The loader detects stalled reads around 12 seconds, retries after about 0.8 and 2.5 seconds and can fall back to the media URL. Flights play at 1.12× with about 260 ms of entrance blending. Video-frame callbacks help schedule the handoff near the last 340 ms. A roughly 760 ms transition reveals the panorama.

### 03 · [Mansions on Fisher](https://mansionsonfisher.com/3d/?&favourites=&type=flyby&flyby=1&side=outside&controlPoint=85)

[The Render Pros](https://therenderpros.com/works/mansions-on-fisher-island) credits its team with the visual package and Vexos implementation. The [settings](https://mansionsonfisher.com/wp-content/themes/3d/assets/s3d/settings.json) and [client](https://mansionsonfisher.com/wp-content/themes/3d/assets/s3d/scripts/index.bundle.js) explain the effect. **85 is a frame identifier**. Restore that frame, side and flyby together. The main viewer draws JPEGs to a 2D canvas with SVG interaction regions aligned to the crop.

There are 200 day and 200 night views. Stops at 5, 45, 85, 125 and 165 have anchored overlays. Frame 85 measures 2560 × 1440 and frame 87 measures 1440 × 810, concentrating detail where visitors stop. Two inside configurations share 121 frames numbered 0–120 with anchors at 1, 30, 60 and 90.

The local server replays two WordPress reads for SVG structure and 12 property records. [Mansion 5](https://apartment-tours.smartorange.com.ua/en/tour/mansion-5/) uses A-Frame and 25 scenes. [Lot 7](https://apartment-tours.smartorange.com.ua/en/english-mension-fisher-island-lot7/?scene=0) uses Pannellum with a one-second scene fade and a desktop field of view of 100° bounded to 20–120°. Its local response uses a single initialization of the opening scene.

### 04–07 · Watsi

[Watsi](https://watsi.ai/desarrollos/maqueta-virtual) describes a process based on plans and renders. Its Next.js marketing pages embed a [shared React viewer](https://tower-explorer-ten.vercel.app/assets/index-Cnv_pQpt.js) on Vercel. The launcher opens that viewer directly. The build refers to per-project `building.json`, `inventory.json` and `surroundings.json` data. These appear inside the compiled code, so the names alone do not establish standalone source downloads.

| Demo | Total / available in sample data | Tested floor and unit | MP4s |
| --- | ---: | --- | ---: |
| [The Landmark Reserve](https://watsi.ai/en/desarrollos/demos/the-landmark-reserve) | 165 / 91 | 31 → 3101 | 8 |
| [Solenne](https://watsi.ai/en/desarrollos/demos/solenne) | 112 / 65 | 33 → 3302 | 14 |
| [The Park Toreo](https://watsi.ai/en/desarrollos/demos/the-park-toreo) | 268 / 152 | t1-16 → T1-1601 | 8 |
| [Tres60 Hipódromo](https://watsi.ai/en/desarrollos/demos/tres60-hipodromo) | 216 / 117 | 1-9 → T1-901 | 4 |

The path `/:slug/floors/:floor/:unit` makes a selection recoverable. Related routes handle 360°, rooms, amenities, gallery and area where enabled. Solenne adds 120 day and 120 night WebP positions at 1600 × 893. It fills a coarse grid before refining to every frame. The MapLibre neighborhood view depends on external OpenFreeMap and Esri services. The counts above describe the demo data only.

### 08–10 · Omnya Lab

- **[Choose Your Seat](https://github.com/omnyalab/omnya-assets/blob/ecb51868fe6e438591e57268a97ee520dbd8b575/public/demo/choose-your-seat/index.html#L24)** identifies photographs and Kling footage. Its [metadata](https://github.com/omnyalab/omnya-assets/blob/ecb51868fe6e438591e57268a97ee520dbd8b575/public/demo/choose-your-seat/assets/meta.json) and 1920 × 1080 ID maps support eight zones, 47 blocks and 279 seat coordinates. A second mask controls highlight intensity. The 36 MP4s include variants and returns. The player reuses fixed views through stand, block, seat, ticket and VIP states.
- **[Hold to Build](https://github.com/omnyalab/omnya-assets/blob/ecb51868fe6e438591e57268a97ee520dbd8b575/public/demo/hold-to-build/index.html#L195-L266)** maps scrolling to 960 AVIF images in `d/0000.avif` through `d/0959.avif`. Captions and navigation use frames 0, 72, 168, 240, 312, 384, 456, 552, 624, 720, 840 and 959. It loads milestones first and fills the gaps progressively. Phones can skip alternate frames.
- **[Burj Al Ballur](https://github.com/omnyalab/omnya-assets/blob/ecb51868fe6e438591e57268a97ee520dbd8b575/public/demo/burj-al-ballur/index.html#L178-L202)** joins seven Kling shots, eliminates duplicate boundaries and blends the last 12 frames into the start. The result is a 625-frame, 24 fps orbit. The player loads the forward movie first, then a reverse movie. Once both are ready it chooses the shorter direction and synchronizes the idle player. The end of one shot becomes a selectable resting point.

### 11–13 · Ascenta Studio

[Ascenta’s portfolio](https://ascentastudio.com/work) lists all three venues. Their page scripts implement a scroll-driven entrance, an overhead section selector, a section image with exact seat picking and a seat panorama. The shared architecture is particularly useful for comparing the production costs of a building with hundreds of potential destinations.

| Published data | [Caldera Arena](https://caldera.ascentastudio.com/) | [Ashdown Park](https://ashdown.ascentastudio.com/) | [Halden Arena](https://halden.ascentastudio.com/) |
| --- | ---: | ---: | ---: |
| Desktop intro dimensions | 3840 × 2160 | 2560 × 1440 | 2560 × 1440 |
| Logical frames | 1,106 | 909 | 336 |
| Section polygons | 26 | 34 | 27 |
| Seat records | 14,549 | 36,809 | 13,897 |
| Selectable sample seats | 45 | 95 | 31 |
| Tested section and seat ID | l107 / 213 | l107 / 870 | l105 / 592 |
| Sample transition rate | 60 fps | 60 fps | 48 fps |

**The entrance.** A viewport aspect ratio below 0.8 selects `mov/`, otherwise `esc/`. The page requests geometry and metadata while the worker starts. The packed streams use indexed compressed video chunks. WebCodecs, OffscreenCanvas and WebGL2 handle supported decode and drawing paths. Ashdown offers half-sampled HEVC and AVC alternatives. The number of logical positions can exceed the number of samples in a particular stream.

**A direct production clue.** In `source/ascenta/ashdown/index.html` the comments around lines 211–225 document 148 extra intermediate frames from Blender, then 187 more, reaching 671 at that stage. The current desktop configuration has 909. The developers measured optical flow with `_ritmo/medir.py` and assigned more scroll distance to frames with large screen movement. This addresses the abrupt acceleration between a tunnel walk and a crane lift. Other notes name `hornear_intro.py`, `hornear_v2.py` and `montar3.py`. The Python scripts themselves were not recovered.

**Picking and travel.** Section polygons come from `geo.json`. A base WebP, highlighted WebP and lossless ID PNG share one crop. The ID is red + 256 × green, read from the unfiltered pixel. Seat information comes from `butacas.json`. Ashdown’s `info.seat` has 2,543 entries sharing 95 representatives. The client restricts availability to seats with their own destinations. The section pair uses `vz_` and `vzr_` and the seat pair uses `va_` and `var_`. The panorama uses four tiles for Caldera and three in the default layout.

**Memory.** The Ashdown source near lines 463–472 describes the cost of preparing every section on hover. The revised player queues low-priority work, interprets ID maps off the main thread and uploads visible textures during the requested flight. A 3840 × 2160 RGBA frame alone takes about 31.6 MiB. Decoding an entire 1,106-frame entrance at once would take roughly 34 GiB.

## End-to-end production workflow · reconstruction

1. **Choose the destinations.** Reconcile the approved site plan, floors, units and room list. Give every building, room or seat a permanent key. Make a list of which moves are allowed from each stop. For a small apartment tour start with a façade, one plan per distinct layout and panoramas for the principal rooms.
2. **Block the camera in 3D.** In a production scene place cameras at the chosen stops, fix the sensor fit and record lens, transform, resolution and crop. A grey-box render is helpful for reviewing clearance. This is a recommendation. No published grey-box pass was verified here.
3. **Export the interaction layer.** Project façade polygons through the exact final camera. For hundreds of objects render an unlit ID pass with no antialiasing, tone mapping or lossy compression. Keep a separate antialiased highlight layer. Save normalized coordinates and a reference viewport.
4. **Create the resting views first.** Render the still, mask and panorama from the same scene revision. Preserve object transforms, sun direction and color processing. Set the panorama’s initial yaw, pitch and field of view to the flight endpoint. Use the still as the loading image.
5. **Make each movement once.** Render the path or create a guided clip between the approved frames. Check window counts, door swings, sign text and furniture occlusion. Reject an altered destination. Make a reverse encode of the approved master. For construction, export individual images. For a long entrance, index keyframes and compressed samples.
6. **Encode for the player.** For a new short 16:9 flight, start with silent H.264, yuv420p, 1920 × 1080, 24 fps, CRF 18–21, a maximum 12–24 frame keyframe interval and front-loaded MP4 metadata. Try 8–15 Mbps as a delivery target and measure actual detail. Keep a 1280 × 720 variant. Use the same aspect and cover crop at both boundaries. A keyframe helps decoding. Only a matching camera and image establish visual continuity.
7. **Load the next probable move.** Fetch the selected flight and destination still first. Keep the outgoing view visible until a decoded frame is ready. Suppress duplicate navigation. At the final frame, align the replacement image and fade the video. Unlock controls after the destination draws. On failure, offer the still and a way back.
8. **Deploy and verify.** Serve range requests, correct MIME types and versioned media. Restore deep links on reload. Test narrow and wide cover crops, slow connections, interrupted transitions, rapid back navigation and repeated room visits. In the supplied package, use the local Node server. A static upload alone cannot replay the captured Fisher requests or provide the seat cache.

## Prompt and configuration vault

### Confirmed settings

| Component | Observed values |
| --- | --- |
| Residence I | 16 H.264 files at 24 fps, CRF 20–22, maximum intervals of 24 or 48 frames. Measured 1.933–18.654 Mbps. The level-three entry is 1920 × 1074 or 1280 × 716. |
| Résidence II | Nine 1280 × 720 clips at 24 fps, CRF 13, maximum interval 12. Measured 8.293–11.791 Mbps. |
| Résidence II panorama | Inward sphere radius 500, 80 × 56 segments. Camera starts at 104°, near 0.1, far 1100. Target 75°, range 35–95°. Longitude 180°, latitude −4°, vertical clamp ±85°. Damping 0.93, idle rotation 2.2°/s, pixel ratio capped at 2. |
| Watsi | Solenne 24 fps, CRF 21, keyint 250. Other three 30 fps, CRF 26, keyint 15. The 34 clips span 5.654–20.340 Mbps. |
| Burj | `(frame + 0.5) / 24` seconds for pool 96, lounge 192, city 264, side 360, crown 456 and top 528. Tower starts at zero. The reverse time is duration minus forward time. |
| Ascenta | Horizontal sensor fit. The panoramas describe latitude limits −60° to +35°. [Caldera 213](https://caldera.ascentastudio.com/esc/info.json?v=970426) has eye [−4.1667, −16.5275, 2.62], final yaw 0.58108549 and pitch 0.07888345 radians, focal 26. [Ashdown 870](https://ashdown.ascentastudio.com/esc/info.json?v=5) uses 26 and [Halden 592](https://halden.ascentastudio.com/esc/info.json?v=5) uses 28. |

### Reconstructed briefs for a new production

These are original working prompts. None was recovered from a creator account.

- **Claude Code** — “Read the existing camera and room manifest. Generate a validator for each stop’s still, mask, outbound and return clips. Flag duplicate IDs, mismatched crops, missing reverse links and views without a return. Preserve publisher files and report the differences.”
- **Blender** — “Use the approved scene and named cameras. Export the first and last frame, world transform, horizontal sensor size, lens, image resolution and projected façade polygons. Produce a separate lossless object-ID pass. Keep the same physical camera for beauty and interaction renders.”
- **Guided video** — “Begin at the supplied façade frame. Move continuously toward the marked balcony and finish on the supplied salon frame. Maintain the exact mullion count, railing spacing, furniture, exposure and horizon. Allow only camera motion and subtle foliage motion. No cuts or added objects.” Use only a model that accepts the required controls. Inspect the result frame by frame.

## Bottlenecks and tests

| Symptom | Cause to check | Practical remedy |
| --- | --- | --- |
| The apartment changes on return | Independent generations or duplicate editing | Reverse the approved master, then compare corresponding frames. |
| The first frame jumps | Different crops, orientation, focal length or grading | Overlay the decoded boundary frame at 50% on its still. Align high-contrast window edges first. |
| A hover selects a neighboring unit | Pointer interpreted in CSS pixels while the image is cropped | Invert the same cover scale and offsets before sampling the ID image. Test ultrawide and portrait. |
| Scroll suddenly accelerates | Each frame gets equal scrolling distance despite larger visual displacement | Weight the per-frame scroll intervals with measured optical flow. |
| The page stalls on a phone | Too many bitmaps, competing preloads or expensive GPU transfers | Bound the active decode window, prioritize the selected clip and discard old textures. |
| Panorama appears rotated | Initial direction differs from the final camera | Store eye, yaw, pitch and focal information with each stop and render a matching first view. |

**Reverse-flight experiment.** FFmpeg decoded all four Résidence II pairs and 17 Watsi pairs to grayscale frames, downscaled to 160 × 90 by area averaging. For every pair I compared outbound frames to the reversed return and searched offsets from −6 to +6 frames. All 21 minimized mean absolute error at zero offset. On a 0–255 scale, errors were 0.235–0.241 for Résidence II and 0.269–0.728 for Watsi. This supports reuse of a reversed sequence with encoding differences. It cannot establish which tool created the original. The full [per-pair results](reversal.csv) include the same-direction comparison.

**Browser checks.** All 13 entries opened locally in Chromium. Tests covered residence interiors, four Watsi unit paths, Fisher flyby and its two linked interiors, a stadium seat, construction scrolling and Burj’s pool stop. For the three Ascenta routes I scrolled through each entrance, then invoked the original player’s section and seat controls for the listed IDs. Each reached its seat view without missing requests. Caldera needed a longer test window on a software renderer. The tests do not cover every device, external map tile, optional venue file or sales service.

**What remains unknown.** Searches of public studio pages, GitHub, tutorials, social posts and newsletters did not produce a verifiable independent end-to-end recreation or original prompts for these builds. TikTok coverage was limited. I found no project-specific confirmation of Claude Code, Blender MCP, Seedance 2.5, depth conditioning or a particular Kling version. Higgsfield delivery does not reveal the generation settings. The private 3D scenes, source camera rigs and live commercial backends remain outside this collection.

See [the direct links](SOURCES.txt) for the primary evidence and [the operating guide](README.md) for local setup, omitted services and optional downloads.

