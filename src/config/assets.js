/* ==========================================================================
   ASSET REGISTRY — the single place that points at files in /public/assets.
   To replace a placeholder, drop your file at the same path (same name), or
   change the path here. Layout code never hard-codes asset paths.
   Set a path to null when a file does not exist yet: the UI then shows a
   clearly labelled "add your file" slot instead of a broken image.
   ========================================================================== */

const BASE = import.meta.env.BASE_URL; // './' in builds, '/' in dev
export const asset = (p) => (p ? `${BASE}assets/${p}` : null);

export const BRAND = {
  name: 'Adobo PutoShop',
  tagline: 'A Creative Mix of Pixels, Design, and Imagination.',
  topic: 'UI/UX Designing Using Adobe Photoshop',
  course: 'COMP 017 – Multimedia',
  creators: ['Denver Reyes', 'Jhayciel Santiago'],
  year: '2026',
};

/* ---- Presenter (Denver Reyes, transparent PNG cut-out) ----
   The default file currently holds a labelled placeholder silhouette.
   Overwrite public/assets/presenter/denver-reyes.png with the real cut-out.
   Optional extra poses: put them in presenter/poses/ and set the paths.
   Any pose left null (or missing on disk) falls back to `default`. */
export const PRESENTER = {
  name: 'Denver Reyes',
  default: asset('presenter/denver-reyes.png'),
  poses: {
    point: null,   // e.g. asset('presenter/poses/point.png')  — pointing toward content
    wave: asset('presenter/poses/wave.webp'), //   — greeting / lesson intro
    think: asset('presenter/poses/think.webp'), //  — reminders, tips
    present: asset('presenter/poses/present.webp'), // — open-hand gesture at an example
  },
  /* Who appears in each pose, when it isn't the default presenter. */
  poseNames: { wave: 'Jhayciel Santiago' },
  /* Set true if the photo faces right and you want it to face the content on
     the left. Leave false if the clothing has text/logos (mirroring flips them). */
  mirror: false,
  /* Set to true once the real PNG is in place — hides the "placeholder" badge. */
  isFinal: true,
};

/* ---- Tutorial video (Lesson 07) ---- */
export const TUTORIAL = {
  title: 'From Blank Canvas to Interface: Designing a Website UI in Adobe Photoshop',
  // Put your exported MP4 here: public/assets/tutorial/tutorial-video/tutorial.mp4
  src: asset('tutorial/tutorial-video/tutorial.mp4'),
  // Optional WebM alternative
  srcWebm: null,
  // English subtitles (WebVTT), generated from the narration with Whisper
  captions: asset('tutorial/tutorial-video/captions-en.vtt'),
  poster: asset('tutorial/poster/tutorial-poster.jpg'),
};

/* ---- Redesign challenge: Photoshop tutorial parts (Lesson 07) ---- */
const PARTS = [
  ['Setting up the canvas', 'We start the redesign with a 1440-pixel web artboard and a twelve-column grid, so every element lines up from the first step.'],
  ['One clear choice', 'The three hidden checkboxes become one clear choice — “Interest only” or “Interest + principal” — written in words a person actually understands.'],
  ['Hierarchy and a review step', 'The amount goes big and bold so it is impossible to miss. A review step repeats everything in plain language, and the button says exactly what it does: “Send $7,800,000.”'],
  ['Building it the right way', 'Buttons are made with shapes so they stay sharp, a type scale gives headings, labels and body text clear sizes, and saved swatches keep the warning red consistent.'],
  ['Before and after, then export', 'A side-by-side of the confusing form and our redesign — same job, same data, but now it is hard to send the wrong amount. Then we name and group the layers and export the assets.'],
];
export const REDESIGN_PARTS = PARTS.map(([title, desc], i) => ({ n: i + 1, title, desc, src: asset(`tutorial/redesign/part-${i + 1}.mp4`) }));

/* ---- Optional narration / background audio (never autoplays) ---- */
export const AUDIO = {
  // e.g. asset('multimedia/audio/lesson-intro.mp3')
  narration: null,
  narrationTitle: 'Lesson narration (add your recording)',
};

/* ---- Authentic Photoshop workspace screenshot for Lesson 02 ----
   Use a screenshot you took yourselves of your own Photoshop install.
   public/assets/lessons/photoshop/workspace.png */
export const SCREENSHOTS = {
  photoshopWorkspace: null,
  artboardSetup: null,  // lessons/workflow/artboard-setup.png
  layersOrganized: null, // lessons/workflow/layers-organized.png
  exportDialog: null,   // lessons/workflow/export-as.png
};
