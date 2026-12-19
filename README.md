# Adobo PutoShop

**A Creative Mix of Pixels, Design, and Imagination.**

An interactive learning website on **UI/UX Designing Using Adobe Photoshop**, made for COMP 017 – Multimedia by **Denver Reyes** and **Jhayciel Santiago**.

The site's look is inspired by a Photoshop-style workspace, but it is not Adobe Photoshop and is not affiliated with Adobe. "Adobo PutoShop" is the name of this project; when the lessons discuss the real software, they call it Adobe Photoshop.

---

## Run it

You need [Node.js](https://nodejs.org) 20 or newer.

```powershell
npm install
```

```powershell
npm run dev
```

Open the address it prints (usually http://localhost:5173).

To build the files you upload to a host:

```powershell
npm run build
```

The finished site is in `dist/`. Every path is relative, so you can upload `dist/` to any static host (GitHub Pages, Netlify, a school server) or open it from a sub-folder. Check the result locally with `npm run preview`.

---

## How the site is organized

| Screen | Address | What it is |
| --- | --- | --- |
| App icon | `#/start` | Click the icon to launch |
| Splash | — | Loading screen; press **Skip**, Esc or Enter to skip it |
| Home | `#/home` | Greeting, quick actions, recent learning projects |
| Workspace | `#/learn/<page>` | Lessons, showcase pages and About Us |

Links can point at a section, for example `#/learn/tools/tool-pen-tool` or `#/learn/workflow/checklist`.

Keyboard: **Ctrl K** (⌘K on Mac) opens search. **Esc** closes panels.

The display settings (the sliders icon at top right) turn the presenter, reduced motion and interface sounds on or off. Sounds are off by default and audio never plays automatically. Progress is saved in the browser (localStorage).

### Fonts

| Font | Used for |
| --- | --- |
| Cageroll Standard | Display headings and the wordmark |
| Cageroll Cage | Outlined lesson numbers |
| Protomo | Small uppercase labels |
| Synkopy Regular | The About Us title only (the file is large, so it is used in one place) |
| Figtree (open source) | Body text |

The font files are in `src/assets/fonts/`. Protomo Outline, Synkopy Flipside and Cageroll Roll were not used.

---

## Asset guide — where your files go

All media lives in **`public/assets/`**. The code never hard-codes a file. Paths are listed in two kinds of files:

- `src/config/assets.js` — presenter, tutorial video, audio, screenshots
- `src/data/*.js` — showcase works, creator profiles, lesson text

When a file is missing, the site shows a labelled "add your file" slot that names the exact path, never a broken image.

### 1. Presenter (Denver Reyes)

| File | Put it at |
| --- | --- |
| Main transparent cut-out | `public/assets/presenter/denver-reyes.png` |
| Optional poses | `public/assets/presenter/poses/point.png`, `wave.png`, `think.png`, `present.png` |

1. Export a **PNG with a transparent background** (not JPG). Crop it tight around the body, keep the original proportions, and use about 1200 px of height or more.
2. Overwrite `denver-reyes.png` with it. The file there now is a labelled placeholder silhouette.
3. In `src/config/assets.js`, set `PRESENTER.isFinal = true` to hide the "placeholder" badge.
4. Poses (optional): save them in `presenter/poses/` and fill in `PRESENTER.poses`, for example `point: asset('presenter/poses/point.png')`. Any pose left as `null` uses the main photo.
5. If the photo faces the wrong way, set `mirror: true`. Don't do this if the clothing has text or a logo, because mirroring flips it.

The site never stretches the image. It sets only the height, adds a soft shadow and glow, and fades the bottom edge so the figure blends in. On phones it moves beside its speech bubble.

### 2. Tutorial video (Lesson 07)

| File | Put it at |
| --- | --- |
| Video (MP4, H.264) | `public/assets/tutorial/tutorial-video/tutorial.mp4` |
| Poster image | `public/assets/tutorial/poster/tutorial-poster.jpg` (replace the placeholder) |
| Captions (optional, WebVTT) | `public/assets/tutorial/tutorial-video/captions-en.vtt` |

In `src/config/assets.js`:

- The current poster is a labelled placeholder: overwrite it with a frame from your video.
- For captions, set `captions: asset('tutorial/tutorial-video/captions-en.vtt')`.
- A WebM copy is optional: set `srcWebm`.

Until the MP4 exists, the player shows "Tutorial video not added yet" and the path. It never shows a fake video.

### 3. Photoshop screenshots (Lessons 02 and 04)

Take these yourselves on your own Photoshop install.

| Screenshot | Put it at | Then set in `src/config/assets.js` |
| --- | --- | --- |
| Workspace with a document open | `public/assets/lessons/photoshop/workspace.png` | `SCREENSHOTS.photoshopWorkspace = asset('lessons/photoshop/workspace.png')` |
| New Document dialog with a web preset | `public/assets/lessons/workflow/artboard-setup.png` | `SCREENSHOTS.artboardSetup = asset('lessons/workflow/artboard-setup.png')` |
| Organized Layers panel | `public/assets/lessons/workflow/layers-organized.png` | `SCREENSHOTS.layersOrganized = …` |
| Export As dialog | `public/assets/lessons/workflow/export-as.png` | `SCREENSHOTS.exportDialog = …` |

### 4. Creator photos and profiles (About Us)

| File | Put it at |
| --- | --- |
| Denver's photo | `public/assets/creators/denver-reyes/profile.jpg` |
| Jhayciel's photo | `public/assets/creators/jhayciel-santiago/profile.jpg` |

Square photos work best. Then edit **`src/data/creators.js`** for each person:

```js
photo: asset('creators/denver-reyes/profile.jpg'),
bio: 'Your short biography.',
description: 'A sentence about your part in the project.',
contributions: ['Lesson writing', 'Tutorial video'],
links: [{ label: 'Portfolio', url: 'https://…' }],
```

Any field left as `null` or empty stays a visible "to be added" placeholder. The project description, objectives and purpose are in the same file under `PROJECT`.

### 5. Creative showcase (your own works)

Everything is in **`src/data/showcase.js`**. Every entry starts as a placeholder. To fill one:

1. Put the file in the folder named in the comment above the list.
2. Fill in the fields.
3. Set `placeholder: false`.

To add more works, copy an entry.

| Showcase page | Data list | Folder |
| --- | --- | --- |
| Photo Editing (before/after slider) | `PHOTO_EDITS` (`original`, `edited`) | `portfolio/photo-editing/` |
| Computer Graphics (gallery + lightbox) | `GRAPHICS` (`thumbnail`, `full`, `category`) | `portfolio/computer-graphics/` |
| Video Editing | `VIDEOS` (`video`, `poster`) | `portfolio/video-editing/` |
| Raster vs. Vector (your examples) | `RASTER_VECTOR_WORKS` | `portfolio/raster-graphics/`, `portfolio/vector-graphics/` |

Paths are written with the helper, for example `thumbnail: asset('portfolio/computer-graphics/poster-thumb.jpg')`. The `thumbnail` can be a smaller copy, about 800 px wide. `full` is the large version opened in the lightbox.

For **Photo Editing**, the two current images (`sample-original.jpg` and `sample-edited.jpg`) are labelled placeholders. Replace them with your real before and after photos; both should have the same size and framing so the slider lines up.

Graphics categories in the filter are taken from the `category` values. Use one of: Poster, Illustration, Layout, Typography, Composition, Digital art.

### 6. Optional audio (Multimedia page)

Put a narration MP3 at `public/assets/multimedia/audio/…` and set `AUDIO.narration` in `src/config/assets.js`. Visitors press Play to hear it.

### 7. Lesson thumbnails

The Home screen's "learning project" thumbnails are small vector drawings, made in `src/components/LessonThumb.jsx` and chosen by each lesson's `thumb` key in `src/data/pages.js`.

To use an image instead, give the lesson an image path in the data, then render an `<img>` in `LessonThumb` when that path is present.

---

## Changing the text

| What | File |
| --- | --- |
| Lesson titles, summaries, key concepts, outline, minutes | `src/data/pages.js` |
| Lesson body text | `src/pages/lessons/L1…L8*.jsx` |
| The 17 tools (function, how it works, UI use, example, shortcut) | `src/data/tools.js` |
| The 12 workflow steps | `src/data/workflow.js` |
| Shortcuts and techniques (Lesson 06) | `src/data/tips.js` |
| References | `src/data/references.js` — add only sources you have checked |
| Brand name, tagline, course | `src/config/assets.js` → `BRAND` |

Colors, spacing, radii, shadows and fonts are design tokens in `src/styles/tokens.css`.

---

## Before you present: checklist

- [ ] Presenter PNG replaced, `PRESENTER.isFinal = true`
- [ ] Tutorial MP4 and poster added
- [ ] Photoshop screenshots added and paths set
- [ ] Creator photos, bios, contributions filled in
- [ ] Showcase works added, `placeholder: false` on each
- [ ] Sample before/after images replaced
- [ ] `npm run build` runs without errors
