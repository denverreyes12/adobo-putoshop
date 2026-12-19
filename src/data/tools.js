/* ==========================================================================
   Lesson 03 tool data. Shortcuts follow Adobe's default Windows keyboard
   shortcuts (Mac: Ctrl → Cmd, Alt → Option). Source: Adobe Photoshop User
   Guide, "Default keyboard shortcuts".
   `demo` selects a small built-in animated illustration (ToolDemo.jsx).
   `image` may point to your own screenshot of the tool in use:
     asset('lessons/photoshop-tools/<file>.png')
   ========================================================================== */

export const TOOL_CATEGORIES = [
  { id: 'arrange', label: 'Navigate & arrange' },
  { id: 'select', label: 'Select' },
  { id: 'create', label: 'Draw, paint & type' },
  { id: 'panels', label: 'Panels & layout aids' },
];

export const TOOLS = [
  {
    name: 'Move Tool', category: 'arrange', icon: 'Move', shortcut: 'V', demo: 'move',
    function: 'Moves layers, groups and selections around the canvas.',
    how: 'Select a layer in the Layers panel (or turn on Auto-Select in the options bar and click directly on an element), then drag. Hold Shift to constrain movement to straight lines; tap the arrow keys to nudge 1 px, or Shift + arrow for 10 px.',
    ui: 'UI layouts are made of many small pieces — buttons, icons, text blocks. The Move tool positions them precisely, and its Align and Distribute buttons in the options bar line up and evenly space several selected layers at once.',
    example: 'Select three navigation links, then use "Distribute horizontal centers" so the gaps between them are identical.',
  },
  {
    name: 'Selection Tools', category: 'select', icon: 'SquareDashed', shortcut: 'M / L / W', demo: 'select',
    function: 'A family of tools that define which pixels an edit affects; everything outside the "marching ants" is protected.',
    how: 'Pick a selection tool, draw or click to make a selection, then edit, fill, copy or mask inside it. Shift adds to a selection, Alt subtracts from it, and Ctrl + D deselects.',
    ui: 'Selections are how you isolate parts of photos for hero images, cut product shots out of backgrounds, or limit an adjustment to one area of a mockup.',
    example: 'Select the sky in a banner photo and lower its brightness so white headline text on top becomes readable.',
  },
  {
    name: 'Marquee Tool', category: 'select', icon: 'SquareDashed', shortcut: 'M', demo: 'marquee',
    function: 'Draws rectangular or elliptical selections.',
    how: 'Drag on the canvas to create a selection. Hold Shift for a perfect square or circle, Alt to draw from the center. In the options bar you can set a Fixed Size or Fixed Ratio.',
    ui: 'Useful for quickly selecting rectangular areas of a screenshot or photo — for example cropping a region to reuse as a card image, or filling an area with a color while blocking out a layout.',
    example: 'Use Fixed Ratio 16:9 to select a perfectly proportioned area of a photo for a video thumbnail.',
  },
  {
    name: 'Lasso Tool', category: 'select', icon: 'Lasso', shortcut: 'L', demo: 'lasso',
    function: 'Draws freehand selections. Its variants are the Polygonal Lasso (straight segments) and the Magnetic Lasso (snaps to edges).',
    how: 'Drag around the area to select it; release to close the shape. With the Polygonal Lasso, click point by point and double-click to close.',
    ui: 'Good for rough isolation of irregular shapes in imagery — for example selecting a person or object you want to place on a landing-page banner, before refining the edge with a mask.',
    example: 'Lasso a coffee cup in a product photo, copy it to a new layer (Ctrl + J), and place it next to the "Order now" button.',
  },
  {
    name: 'Quick Selection Tool', category: 'select', icon: 'WandSparkles', shortcut: 'W', demo: 'quick',
    function: 'Selects areas by "painting" over them; Photoshop expands the selection to similar edges automatically. Grouped with the Object Selection and Magic Wand tools.',
    how: 'Brush over the subject; the selection grows as you paint. Alt-paint to remove areas. Click Select and Mask in the options bar to refine soft edges like hair.',
    ui: 'The fastest way to cut subjects out of photos for hero sections, profile cards and promotional banners.',
    example: 'Paint over a person in a team photo to isolate them for an "About us" card with a pastel background.',
  },
  {
    name: 'Shape Tools', category: 'create', icon: 'Shapes', shortcut: 'U', demo: 'shape',
    function: 'Draw vector shapes — Rectangle, Ellipse, Triangle, Polygon, Line and Custom Shape — as editable shape layers.',
    how: 'Choose a shape tool, set Fill, Stroke and corner radius in the options bar or Properties panel, then drag on the canvas. Click once (without dragging) to type exact dimensions.',
    ui: 'Almost every interface element starts as a shape: buttons, cards, input fields, navigation bars, avatars, dividers. Because shapes are vector, they stay crisp at any zoom and can be resized without losing quality.',
    example: 'Draw a 160 × 48 px rectangle with a 24 px corner radius, fill it with the brand blue, and you have a pill-shaped button.',
  },
  {
    name: 'Type Tool', category: 'create', icon: 'Type', shortcut: 'T', demo: 'type',
    function: 'Creates editable text layers (Horizontal and Vertical Type).',
    how: 'Click once for "point text" (headings, labels) or drag a box for "paragraph text" (body copy that wraps). Adjust font, size, leading and tracking in the Character panel and alignment in the Paragraph panel.',
    ui: 'Typography carries most of an interface’s content. The Type tool sets up headings, body text, button labels and navigation with consistent sizes, so you can test hierarchy and readability before development.',
    example: 'Create a type scale: H1 40 px, H2 28 px, body 16 px with 24 px leading — then save each as a Character Style.',
  },
  {
    name: 'Pen Tool', category: 'create', icon: 'PenTool', shortcut: 'P', demo: 'pen',
    function: 'Draws precise vector paths using anchor points and Bézier curves.',
    how: 'Click to place straight-line anchor points; click and drag to create curves. Close a path by clicking the first point. Use the Direct Selection tool (A) to adjust points later.',
    ui: 'Used for custom icons, logos, unusual shapes and precise cut-out paths around product photos. Paths stay sharp at any resolution.',
    example: 'Trace a simple custom icon (like a leaf or chat bubble) with the Pen tool and set it as a shape layer for your navigation.',
  },
  {
    name: 'Brush Tool', category: 'create', icon: 'Brush', shortcut: 'B', demo: 'brush',
    function: 'Paints pixels with the foreground color using adjustable size, hardness, opacity and flow.',
    how: 'Choose a brush tip, then paint. Press [ and ] to shrink or enlarge the brush; Shift + [ / ] changes hardness. Lower opacity for soft, buildable strokes.',
    ui: 'In UI work the brush is mostly used on layer masks (painting black to hide, white to reveal), for soft shadows and glows, and for touching up imagery rather than for drawing interface elements.',
    example: 'On a mask, paint with a soft black brush at 30% opacity to fade the bottom of a hero photo into the page background.',
  },
  {
    name: 'Eyedropper Tool', category: 'create', icon: 'Pipette', shortcut: 'I', demo: 'eyedropper',
    function: 'Samples a color from the canvas and sets it as the foreground color.',
    how: 'Click any pixel to sample it. Alt-click samples it as the background color. While using the Brush, hold Alt to switch to the eyedropper temporarily.',
    ui: 'Keeps colors consistent: sample the exact brand color from a logo or the reference design instead of guessing hex values, then save it as a swatch.',
    example: 'Sample the blue from a client’s logo, then add it to the Swatches panel so every button uses the same value.',
  },
  {
    name: 'Crop Tool', category: 'arrange', icon: 'Crop', shortcut: 'C', demo: 'crop',
    function: 'Trims the canvas or image to a chosen area and aspect ratio; it can also straighten images.',
    how: 'Drag the crop handles or choose a ratio (1:1, 16:9, custom) in the options bar, then press Enter. Untick "Delete Cropped Pixels" to keep the hidden areas recoverable.',
    ui: 'Used to frame photos for specific slots in a layout — square avatars, 16:9 thumbnails, wide hero banners — so imagery fits its container.',
    example: 'Crop a portrait to 1:1 for a circular profile avatar used in a comment section.',
  },
  {
    name: 'Zoom Tool', category: 'arrange', icon: 'ZoomIn', shortcut: 'Z', demo: 'zoom',
    function: 'Magnifies or reduces the view of the document — it never changes the actual image size.',
    how: 'Click to zoom in, Alt-click to zoom out, or drag to zoom into an area. Ctrl + 0 fits the document on screen; Ctrl + 1 shows 100% (actual pixels).',
    ui: 'UI designers zoom in to check pixel alignment, edges and small text, then return to 100% to judge how the design will really look on screen.',
    example: 'Zoom to 400% to check that a 1 px divider lines up exactly with whole pixels rather than blurring across two.',
  },
  {
    name: 'Hand Tool', category: 'arrange', icon: 'Hand', shortcut: 'H', demo: 'hand',
    function: 'Pans (scrolls) around the document when it is larger than the window.',
    how: 'Drag to move the view. The fastest way: hold the Spacebar while any other tool is active, drag, and release to return to that tool.',
    ui: 'Long web pages and multiple artboards rarely fit on screen; the Hand tool lets you move between sections quickly without changing zoom.',
    example: 'While editing the footer, hold Space and drag up to check how it relates to the hero at the top.',
  },
  {
    name: 'Layers Panel', category: 'panels', icon: 'Layers', shortcut: 'F7', demo: 'layers',
    function: 'Lists every layer and group in the document and controls stacking order, visibility, opacity, blending, masks and styles.',
    how: 'Click to select a layer; drag to reorder; click the eye icon to hide/show; Ctrl + G groups selected layers; double-click a name to rename it; double-click the thumbnail area to open Layer Style.',
    ui: 'A web page in Photoshop can contain hundreds of layers. Well-named groups (Header, Hero, Cards, Footer) make the file understandable for you, your teammates and the developers who build it.',
    example: 'Group the logo, links and button into a group named "Navigation", so the whole bar can be moved or hidden in one click.',
  },
  {
    name: 'Properties Panel', category: 'panels', icon: 'SlidersHorizontal', shortcut: 'Window → Properties', demo: 'properties',
    function: 'Shows the editable settings of whatever is selected — size and position (W, H, X, Y), shape fill and stroke, corner radius, type settings, mask feathering and more.',
    how: 'Select a layer and open Window → Properties. Type exact numbers into the fields instead of dragging by eye.',
    ui: 'UI design is numeric: a button is exactly 48 px tall, a card radius is exactly 12 px. The Properties panel is where those exact values are set and checked.',
    example: 'Select a card shape and set W 320, H 200, and all four corners to 12 px so every card in the grid matches.',
  },
  {
    name: 'Artboards', category: 'panels', icon: 'Frame', shortcut: 'V (Artboard tool, with Move)', demo: 'artboards',
    function: 'Containers inside one document that each act like a separate canvas — ideal for multiple screens or screen sizes.',
    how: 'Choose File → New and pick a Web or Mobile preset, or use the Artboard tool (grouped with the Move tool) to draw or add artboards. Click the + handles beside an artboard to add another next to it.',
    ui: 'Design the desktop, tablet and mobile versions of a page side by side, or a whole flow (Home → Product → Checkout) in one file, and export each artboard separately.',
    example: 'Create a 1440 px desktop artboard and a 390 px mobile artboard of the same landing page to compare layouts.',
  },
  {
    name: 'Guides and Grids', category: 'panels', icon: 'Grid3x3', shortcut: 'Ctrl + ; (guides) · Ctrl + \' (grid)', demo: 'guides',
    function: 'Non-printing lines that help you align and space elements; objects can snap to them.',
    how: 'Show rulers (Ctrl + R) and drag guides out from them, or use View → Guides → New Guide Layout to create columns, gutters and margins. Set grid spacing in Preferences → Guides, Grid & Slices.',
    ui: 'Column grids are the backbone of web layouts. A 12-column guide layout keeps content aligned and makes the design easier to translate into code later.',
    example: 'New Guide Layout: 12 columns, 24 px gutter, 80 px margins on a 1440 px artboard.',
  },
];

export const toolSlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
