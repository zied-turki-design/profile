// Add your finished images and videos to public/images and public/videos.
// Keep the file names here in sync with the files you send later.
export const SITE = {
  name: 'Zied Turki',
  role: "Interior design, Master's candidate",
  place: 'Tunisia',
  email: 'ziedturki05@gmail.com',
}

export const ABOUT = {
  photo: 'images/about/zied.jpg',
  title: 'About',
  text: [
    "I'm an interior designer completing a Master's in professional interior design at the Institut Supérieur des Beaux-Arts de Nabeul, in Tunisia.",
    'Alongside my studies I run QuadLine Design, a freelance 3D visualization studio, where I produce renders for architecture and design projects.',
    "I'm looking for an internship in an interior design or architecture studio, where I can learn from a team and contribute my visualization skills.",
  ],
}

export const PRACTICE = {
  intro: 'Personal projects where I test ideas and refine every detail, from model to final frame.',
  items: [
    { src: 'images/practice/I1 — 4%5.jpg', thumbnail: 'images/practice/I1-thumb.jpg', ratio: '4 / 5', width: 3800, height: 4750, title: 'Project 01', meta: 'Interior visualization' },
    { src: 'images/practice/I2 — 3%2.jpg', thumbnail: 'images/practice/I2-thumb.jpg', ratio: '3 / 2', width: 6000, height: 4000, title: 'Project 02', meta: 'Interior visualization' },
    { src: 'images/practice/I3 — 9%16.png', ratio: '9 / 16', width: 752, height: 1344, title: 'Project 03', meta: 'Interior visualization' },
    { src: 'images/practice/I4 — 4%5.jpg', thumbnail: 'images/practice/I4-thumb.jpg', ratio: '4 / 5', width: 4000, height: 5000, title: 'Project 04', meta: 'Interior visualization' },
    { src: 'images/practice/I5 — 2%3.jpeg', thumbnail: 'images/practice/I5-thumb.jpg', ratio: '2 / 3', width: 2048, height: 3072, title: 'Project 05', meta: 'Interior visualization' },
    { src: 'images/practice/I6 — 4%3.jpeg', thumbnail: 'images/practice/I6-thumb.jpg', ratio: '4 / 3', width: 4000, height: 3000, title: 'Project 06', meta: 'Interior visualization' },
    { src: 'images/practice/I7 — 4%3.png', ratio: '4 / 3', width: 1376, height: 1032, title: 'Project 07', meta: 'Interior visualization' },
    { src: 'images/practice/i8 1%1.jpg', thumbnail: 'images/practice/I8-thumb.jpg', ratio: '1 / 1', width: 4000, height: 4000, title: 'Project 08', meta: 'Interior visualization' },
    { src: 'images/practice/I9 — 16%9.jpg', thumbnail: 'images/practice/I9-thumb.jpg', ratio: '16 / 9', width: 5120, height: 2880, title: 'Project 09', meta: 'Interior visualization' },
  ],
  finalItems: [
    { src: 'images/university/R 1.jpg', thumbnail: 'images/university/R 1-thumb.jpg', width: 2000, height: 2000, ratio: '1 / 1', title: 'R1' },
    { src: 'images/university/R 2.png', thumbnail: 'images/university/R 2-thumb.jpg', width: 2000, height: 2000, ratio: '1 / 1', title: 'R2' },
    { src: 'images/university/R 3.png', thumbnail: 'images/university/R 3-thumb.jpg', width: 2000, height: 2000, ratio: '1 / 1', title: 'R3' },
  ],
}

export const UNIVERSITY_PROJECTS = [
  {
    title: 'Concept Store: Design and Execution',
    text: 'The brief: choose an inspiration and design a concept store that sells products drawn from it.',
    facts: [['Year', '2025'], ['Course', "Master's, Interior Design"], ['Software', 'Autocad, 3ds Max, Corona, Photoshop']],
    plans: [
      { src: 'images/university/floorplan lvl0.png', thumbnail: 'images/university/floorplan lvl0-thumb.png', width: 6035, height: 4311, ratio: '6035 / 4311', title: 'Floor plan, level 0' },
      { src: 'images/university/design.jpg', width: 1682, height: 1188, ratio: '1682 / 1188', title: 'Concept sketches' },
    ],
    renders: [
      { src: 'images/university/R 1.jpg', thumbnail: 'images/university/R 1-thumb.jpg', width: 2000, height: 2000, ratio: '1 / 1', title: 'Render 1', meta: 'Orange mural wall' },
      { src: 'images/university/R 2.png', thumbnail: 'images/university/R 2-thumb.jpg', width: 2000, height: 2000, ratio: '1 / 1', title: 'Render 2', meta: 'Juice bar' },
      { src: 'images/university/R 3.png', thumbnail: 'images/university/R 3-thumb.jpg', width: 2000, height: 2000, ratio: '1 / 1', title: 'Render 3', meta: 'Cosmetic products exhibition space' },
    ],
  },
  {
    title: 'SOMEF Stand: Technical Construction File',
    text: 'Deliverable: Technical file for the construction of a trade show stand',
    facts: [['Date', '25 May 2026'], ['Course', "Master's, Interior Design"], ['Software', 'Autocad, 3ds Max, Corona, Photoshop']],
    plans: [
      { src: 'images/university/floorplan p2.png', thumbnail: 'images/university/floorplan p2-thumb.jpg', width: 2031, height: 1326, ratio: '2031 / 1326', title: 'Floor plan' },
      { src: 'images/university/designp2.png', thumbnail: 'images/university/designp2-thumb.jpg', width: 2105, height: 1351, ratio: '2105 / 1351', title: 'Design' },
    ],
    showRenderCaptions: false,
    renders: [
      { src: 'images/university/R1 p2.png', thumbnail: 'images/university/R1 p2-thumb.jpg', width: 1388, height: 833, ratio: '1388 / 833', title: 'Render 1' },
      { src: 'images/university/R2 p2.png', thumbnail: 'images/university/R2 p2-thumb.jpg', width: 1369, height: 814, ratio: '1369 / 814', title: 'Render 2' },
      { src: 'images/university/R3 p2.png', thumbnail: 'images/university/R3 p2-thumb.jpg', width: 1388, height: 833, ratio: '1388 / 833', title: 'Render 3' },
      { src: 'images/university/R4 p2.png', thumbnail: 'images/university/R4 p2-thumb.jpg', width: 1388, height: 833, ratio: '1388 / 833', title: 'Render 4' },
      { src: 'images/university/R5 p2.png', thumbnail: 'images/university/R5 p2-thumb.jpg', width: 1388, height: 833, ratio: '1388 / 833', title: 'Render 5' },
      { src: 'images/university/R6 p2.png', thumbnail: 'images/university/R6 p2-thumb.jpg', width: 1249, height: 750, ratio: '1249 / 750', title: 'Render 6' },
    ],
  },
]

export const VIDEOS = [
  {
    title: 'Grain & Light',
    text: 'A cinematic film of a timber-lined interior',
    format: 'Vertical 9:16',
    embed: '',
    src: 'videos/24.mov',
    poster: '',
    orientation: 'portrait',
    width: 1080,
    height: 1920,
    autoplay: true,
    muted: false,
    loop: true,
    photo: { src: 'images/videos/cinematic-interior.jpg', thumbnail: 'images/videos/cinematic-interior-thumb.jpg', width: 6000, height: 4000, ratio: '3 / 2', title: 'Cinematic interior still' },
    tools: ['3ds Max', 'Corona Renderer', 'Kling', 'DaVinci Resolve'],
    steps: [
      'Modelled the space from the plans in 3ds Max.',
      'Set up materials and lighting.',
      'Rendered the hero frame in Corona.',
      'Generated additional frames from the render and animated them in Kling.',
      'Edited the film in DaVinci Resolve and added music.',
    ],
  },
]
