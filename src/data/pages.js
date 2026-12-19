/* ==========================================================================
   PAGE REGISTRY — drives the sidebar, search, right panel, status bar,
   welcome screen and progress tracking. Add or rename lessons here.
   `sections` ids must match the `id` attributes inside each page component.
   `icon` is a lucide-react icon name (see src/components/Icon.jsx).
   ========================================================================== */

export const LESSONS = [
  {
    id: 'intro-uiux',
    number: 1,
    title: 'Introduction to UI/UX Design',
    short: 'Intro to UI/UX',
    icon: 'MousePointerClick',
    thumb: 'uiux',
    summary: 'What UI and UX mean, how they differ, and why both decide whether a product works for people.',
    keyConcepts: ['User Interface (UI)', 'User Experience (UX)', 'Usability', 'User satisfaction'],
    relatedTools: ['Artboards', 'Shape Tools', 'Type Tool'],
    tip: 'When you judge a screen, ask two questions: "Does it look clear?" (UI) and "Could someone finish their task without help?" (UX).',
    minutes: 12,
    sections: [
      { id: 'what-is-ui', title: 'What is UI?' },
      { id: 'what-is-ux', title: 'What is UX?' },
      { id: 'ui-vs-ux', title: 'UI vs UX' },
      { id: 'why-it-matters', title: 'Why it matters' },
      { id: 'together', title: 'How they work together' },
      { id: 'examples', title: 'Effective vs ineffective' },
      { id: 'satisfaction', title: 'Satisfaction & usability' },
      { id: 'takeaways', title: 'Key takeaways' },
    ],
  },
  {
    id: 'photoshop',
    number: 2,
    title: 'Introduction to Adobe Photoshop',
    short: 'Adobe Photoshop',
    icon: 'Layers',
    thumb: 'photoshop',
    summary: 'Where Photoshop came from, what it is used for, and a guided tour of the workspace you will design in.',
    keyConcepts: ['Raster editing', 'Workspace', 'Toolbar & panels', 'Layers', 'Artboards & guides'],
    relatedTools: ['Layers Panel', 'Properties Panel', 'Artboards', 'Guides and Grids'],
    tip: 'Window → Workspace → Reset restores a messy workspace. You cannot break Photoshop by moving panels around.',
    minutes: 14,
    sections: [
      { id: 'what-is-photoshop', title: 'What is Photoshop?' },
      { id: 'history', title: 'A short history' },
      { id: 'applications', title: 'Common applications' },
      { id: 'for-ui', title: 'Photoshop for UI design' },
      { id: 'workspace', title: 'The workspace' },
      { id: 'toolbar-panels', title: 'Toolbar & panels' },
      { id: 'layers', title: 'Layers & groups' },
      { id: 'artboards', title: 'Artboards & guides' },
      { id: 'takeaways', title: 'Key takeaways' },
    ],
  },
  {
    id: 'tools',
    number: 3,
    title: 'Essential Photoshop Tools for UI Design',
    short: 'Essential Tools',
    icon: 'Wrench',
    thumb: 'tools',
    summary: 'Seventeen tools and panels you will use on every interface, each with what it does and how it helps UI work.',
    keyConcepts: ['Selection vs. shape tools', 'Vector shapes', 'Live type', 'Panels as controls'],
    relatedTools: ['Move Tool', 'Shape Tools', 'Type Tool', 'Pen Tool'],
    tip: 'Hover any tool in Photoshop and pause — Rich Tooltips show a short looping demo of what it does.',
    minutes: 18,
    sections: [
      { id: 'tool-gallery', title: 'Interactive tool gallery' },
      { id: 'choosing', title: 'Choosing the right tool' },
      { id: 'takeaways', title: 'Key takeaways' },
    ],
  },
  {
    id: 'workflow',
    number: 4,
    title: 'UI Design Workflow in Photoshop',
    short: 'UI Workflow',
    icon: 'Workflow',
    thumb: 'workflow',
    summary: 'A twelve-stage process for designing a website interface, from purpose and audience to exported assets.',
    keyConcepts: ['Purpose & audience', 'Layout planning', 'Grids', 'Components', 'Export'],
    relatedTools: ['Artboards', 'Guides and Grids', 'Shape Tools', 'Type Tool', 'Layers Panel'],
    tip: 'Name layers as you go. Renaming 200 layers called "Rectangle 14 copy 3" at the end is nobody’s idea of fun.',
    minutes: 20,
    sections: [
      { id: 'overview', title: 'The process at a glance' },
      { id: 'stepper', title: 'Step-by-step workflow' },
      { id: 'checklist', title: 'Before you hand off' },
      { id: 'takeaways', title: 'Key takeaways' },
    ],
  },
  {
    id: 'principles',
    number: 5,
    title: 'UI/UX Design Principles',
    short: 'Design Principles',
    icon: 'Scale',
    thumb: 'principles',
    summary: 'Ten principles that make interfaces readable and usable — each with a live before-and-after demonstration.',
    keyConcepts: ['Visual hierarchy', 'Consistency', 'Contrast', 'Accessibility', 'Feedback'],
    relatedTools: ['Type Tool', 'Properties Panel', 'Guides and Grids', 'Eyedropper Tool'],
    tip: 'Squint at your design. Whatever you can still see when it is blurry is what users notice first.',
    minutes: 22,
    sections: [
      { id: 'intro', title: 'Why principles?' },
      { id: 'hierarchy', title: 'Visual hierarchy' },
      { id: 'consistency', title: 'Consistency' },
      { id: 'alignment', title: 'Alignment' },
      { id: 'contrast', title: 'Contrast' },
      { id: 'balance', title: 'Balance' },
      { id: 'proximity', title: 'Proximity' },
      { id: 'simplicity', title: 'Simplicity' },
      { id: 'accessibility', title: 'Accessibility' },
      { id: 'feedback', title: 'User feedback' },
      { id: 'navigation', title: 'Navigation & usability' },
      { id: 'takeaways', title: 'Key takeaways' },
    ],
  },
  {
    id: 'tips',
    number: 6,
    title: 'Photoshop Tips and Tricks',
    short: 'Tips & Tricks',
    icon: 'Sparkles',
    thumb: 'tips',
    summary: 'Shortcuts and non-destructive habits that make UI work in Photoshop faster, cleaner and easier to change.',
    keyConcepts: ['Shortcuts', 'Smart Objects', 'Layer masks', 'Non-destructive editing', 'Export'],
    relatedTools: ['Layers Panel', 'Properties Panel', 'Brush Tool'],
    tip: 'Hold Space while using any tool to switch to the Hand tool temporarily — release it to go back.',
    minutes: 16,
    sections: [
      { id: 'shortcuts', title: 'Keyboard shortcuts' },
      { id: 'techniques', title: 'Techniques explorer' },
      { id: 'takeaways', title: 'Key takeaways' },
    ],
  },
  {
    id: 'video',
    number: 7,
    title: 'Practical Video Tutorial',
    short: 'Video Tutorial',
    icon: 'Clapperboard',
    thumb: 'video',
    summary: 'Our own screen-recorded walkthrough: designing a website interface in Adobe Photoshop from a blank canvas.',
    keyConcepts: ['Applying the workflow', 'Real tool usage', 'Design decisions'],
    relatedTools: ['Artboards', 'Shape Tools', 'Type Tool', 'Layers Panel'],
    tip: 'Pause the video and recreate each step in your own Photoshop file — following along beats watching.',
    minutes: 10,
    sections: [
      { id: 'player', title: 'Watch the tutorial' },
      { id: 'covers', title: 'What the video covers' },
      { id: 'follow-along', title: 'Follow-along checklist' },
    ],
  },
  {
    id: 'conclusion',
    number: 8,
    title: 'Conclusion and References',
    short: 'Conclusion',
    icon: 'Flag',
    thumb: 'conclusion',
    summary: 'What we learned about UI/UX, Photoshop’s role in interface design, and where to continue learning.',
    keyConcepts: ['Summary', 'Photoshop’s role', 'Practical applications', 'Next steps'],
    relatedTools: [],
    tip: 'The best way to remember this material is to design one small, real interface this week.',
    minutes: 8,
    sections: [
      { id: 'summary', title: 'Summary of UI/UX' },
      { id: 'photoshop-role', title: 'Photoshop’s role' },
      { id: 'applications', title: 'Practical applications' },
      { id: 'takeaways', title: 'Key takeaways' },
      { id: 'next', title: 'Keep learning' },
    ],
  },
];

export const REFERENCES_PAGE = {
  id: 'references',
  title: 'References',
  short: 'References',
  icon: 'BookMarked',
  parent: 'conclusion',
  summary: 'Sources used for the lessons: official Adobe documentation, standards and established UX literature.',
  sections: [
    { id: 'documentation', title: 'Official documentation' },
    { id: 'ux-research', title: 'UX research & standards' },
    { id: 'books', title: 'Books' },
    { id: 'attribution', title: 'Attribution notes' },
  ],
};

export const SHOWCASE = [
  {
    id: 'multimedia', title: 'Multimedia Elements', short: 'Multimedia Elements', icon: 'Shapes',
    summary: 'Text, images, audio, video and animation — each demonstrated by a working part of this site.',
    sections: [
      { id: 'text', title: 'Text' }, { id: 'images', title: 'Images' }, { id: 'audio', title: 'Audio' },
      { id: 'video', title: 'Video' }, { id: 'animation', title: 'Animation' },
    ],
  },
  {
    id: 'design-elements', title: 'Elements of Design', short: 'Design Elements', icon: 'Spline',
    summary: 'Line, shape, form, color, texture, space and value — the raw materials of every interface.',
    sections: [{ id: 'elements', title: 'The seven elements' }, { id: 'in-ui', title: 'Elements in one UI' }],
  },
  {
    id: 'design-principles', title: 'Principles of Design', short: 'Design Principles', icon: 'LayoutGrid',
    summary: 'Balance, contrast, emphasis, movement, pattern, rhythm, unity, proportion and hierarchy, demonstrated.',
    sections: [{ id: 'principles', title: 'Nine principles' }],
  },
  {
    id: 'raster-vector', title: 'Raster vs. Vector', short: 'Raster vs. Vector', icon: 'ZoomIn',
    summary: 'Zoom into pixels and paths to see why icons and logos stay sharp while photos do not.',
    sections: [
      { id: 'zoom', title: 'Zoom comparison' }, { id: 'formats', title: 'File formats' },
      { id: 'uses', title: 'When to use which' }, { id: 'student-assets', title: 'Our raster & vector work' },
    ],
  },
  {
    id: 'photo-editing', title: 'Photo Editing', short: 'Photo Editing', icon: 'SlidersHorizontal',
    summary: 'Before-and-after comparisons of our photo edits with the techniques and tools used.',
    sections: [{ id: 'works', title: 'Edits' }],
  },
  {
    id: 'computer-graphics', title: 'Computer Graphics', short: 'Computer Graphics', icon: 'Image',
    summary: 'Posters, illustrations, layouts and typography designs created by the team.',
    sections: [{ id: 'gallery', title: 'Gallery' }],
  },
  {
    id: 'video-editing', title: 'Video Editing', short: 'Video Editing', icon: 'Film',
    summary: 'Our edited video projects with the techniques and software behind each one.',
    sections: [{ id: 'videos', title: 'Video projects' }],
  },
];

export const OVERVIEW_PAGE = {
  id: 'overview', title: 'Course Overview', short: 'Overview', icon: 'House',
  summary: 'Start here: what this learning environment covers and how to move through it.',
  sections: [{ id: 'start', title: 'Start here' }, { id: 'path', title: 'Learning path' }, { id: 'how', title: 'How to use the workspace' }],
};

export const ABOUT_PAGE = {
  id: 'about', title: 'About Us', short: 'About Us', icon: 'Users',
  summary: 'The project, its objectives, and the two people who made it.',
  sections: [{ id: 'project', title: 'The project' }, { id: 'creators', title: 'Creators' }, { id: 'credits', title: 'Credits' }],
};

export const ALL_PAGES = [OVERVIEW_PAGE, ...LESSONS, REFERENCES_PAGE, ...SHOWCASE, ABOUT_PAGE];
export const PAGE_BY_ID = Object.fromEntries(ALL_PAGES.map((p) => [p.id, p]));

/* Reading order used by Previous / Next */
export const READING_ORDER = ['overview', ...LESSONS.map((l) => l.id), 'references', ...SHOWCASE.map((s) => s.id), 'about'];

export const pageKind = (id) =>
  LESSONS.some((l) => l.id === id) ? 'lesson' : SHOWCASE.some((s) => s.id === id) ? 'showcase' : id;
