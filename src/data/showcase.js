import { asset } from '../config/assets.js';

/* ==========================================================================
   CREATIVE SHOWCASE DATA — your own work goes here.
   Every entry below is an EMPTY SLOT until you fill it in. Slots with
   `placeholder: true` are shown with a clear "placeholder" label.
   To add a work: put the files in the folder named in the comment, fill in
   the fields, and set placeholder: false. Add more entries by copying one.

   Fields: title, category, creator, thumbnail, full, description,
           tools[], techniques[], mediaType ('image' | 'video'),
           original + edited (photo editing), video + poster (video editing)
   ========================================================================== */

/* public/assets/portfolio/photo-editing/ */
export const PHOTO_EDITS = [
  { title: '(sleepless nights)²', creator: 'Denver Reyes', original: null, edited: asset('portfolio/photo-editing/sleepless-nights.jpg'),
    description: 'A close-up eye portrait styled like a game-case cover, with a brushed-metal header, film grain and dust.',
    tools: ['Adobe Photoshop'], techniques: ['Compositing', 'Color grading', 'Texture overlays'] },
];

/* public/assets/portfolio/computer-graphics/ */
export const GRAPHICS = [
  { title: 'The Five Elements of Multimedia', category: 'Poster', creator: 'Denver Reyes',
    thumbnail: asset('portfolio/computer-graphics/five-elements-of-multimedia.jpg'), full: asset('portfolio/computer-graphics/five-elements-of-multimedia.jpg'),
    description: 'An infographic poster on text, graphics, audio, video and animation, styled as a retro desktop full of program windows.',
    tools: ['Adobe Photoshop'], techniques: ['Layout', 'Typography', 'Compositing'] },
];

/* public/assets/portfolio/video-editing/ */
export const VIDEOS = [
  { title: 'dnvr — title sequence', creator: 'Denver Reyes', video: asset('portfolio/video-editing/dnvr-title.mp4'), poster: null,
    description: 'A personal title sequence edit.', tools: ['Video editing software'], techniques: ['Motion text', 'Cutting to music'] },
];

/* public/assets/portfolio/raster-graphics/ and vector-graphics/ */
export const RASTER_VECTOR_WORKS = [
  { kind: 'Raster', title: 'Cry of Nature', creator: 'Denver Reyes',
    thumbnail: asset('portfolio/raster-graphics/cry-of-nature.jpg'), full: asset('portfolio/raster-graphics/cry-of-nature.jpg'),
    description: 'A movie-style poster made in Photoshop: a half-green, half-burning Earth held between two hands, built from layered photos, light effects and texture.' },
  { kind: 'Vector', title: 'Vector graphic', creator: 'Jhayciel Santiago',
    thumbnail: asset('portfolio/vector-graphics/santiago-vector.svg'), full: asset('portfolio/vector-graphics/santiago-vector.svg'),
    description: 'A vector illustration drawn with paths and shapes, so it stays sharp at any size.' },
];
