// Add your finished images and videos to public/images and public/videos.
// Keep the file names here in sync with the files you send later.
export const SITE = {
  name: 'Zied Turki',
  role: 'Interior designer & 3D visualizer',
  place: 'Tunisia',
  email: 'ziedturki05@gmail.com',
  phone: '+216 24 544 812',
  linkedin: 'https://www.linkedin.com/in/zied-turki-design/',
  // Put the PDF in public/cv/ and set its path here, e.g. 'cv/Zied-Turki-CV.pdf'.
  // The "CV (PDF)" links in the menu, Info panel and footer appear only when this is set.
  cv: '',
}

export const ABOUT = {
  title: 'About',
  photo: 'images/about/zied-turki.jpg',
  text: [
    "I'm an interior designer and 3D visualizer, and a Master's student at ISBA Nabeul in Tunisia.",
    'Alongside my studies I run QuadLine Design, a freelance 3D visualization studio, where I produce renders for architecture and design projects.',
    "I'm looking for an internship in an interior design or architecture studio, where I can learn from a team and contribute my visualization skills.",
    'Available for a 14-week full-time internship, 1 February – 8 May 2027, on-site in Tunisia or remote.',
  ],
  facts: [
    ['Education', "Professional Master's, Space Design & Interior Architecture, ISBA Nabeul (2025–2027)\nLicence in Interior Design, ISBA Nabeul (2022–2025)"],
    ['Tools', '3ds Max · Corona Renderer · Photoshop · AutoCAD · DaVinci Resolve'],
    ['Languages', 'Arabic · English'],
    ['Based in', 'Hammamet, Tunisia'],
    ['Time zone', 'Tunisia time (CET, UTC+1), for on-site or remote work'],
  ],
}

export const PRACTICE = {
  intro: "I'm Zied Turki, an interior designer and 3D visualizer studying for a Master's at ISBA Nabeul. Here are personal projects where I test ideas and refine every detail. Some are original designs; others are recreations of built projects I admire, modelled and rendered by me and credited to their designers.",
  items: [
    { src: 'images/practice/I1 — 4%5.jpg', thumbnail: 'images/practice/I1-thumb.jpg', ratio: '4 / 5', width: 3800, height: 4750, title: 'Dining room', meta: 'Interior visualization', credit: { project: 'East Melbourne Residence', designer: 'Hecker Guthrie', url: 'https://thelocalproject.com.au/videos/east-melbourne-residence-by-hecker-guthrie-video-feature-the-local-project/' } },
    { src: 'images/practice/I2 — 3%2.jpg', thumbnail: 'images/practice/I2-thumb.jpg', ratio: '3 / 2', width: 2700, height: 1800, title: 'Timber living and kitchen', meta: 'Interior visualization', credit: { project: 'Red Crest House', designer: 'Dion Keech Architects', url: 'https://dionkeech.com.au/' } },
    { src: 'images/practice/I3 — 9%16.png', ratio: '9 / 16', width: 752, height: 1344, title: 'Kitchen detail', meta: 'Interior visualization', credit: { project: 'Red Crest House', designer: 'Dion Keech Architects', url: 'https://dionkeech.com.au/' } },
    { src: 'images/practice/I4 — 4%5.jpg', thumbnail: 'images/practice/I4-thumb.jpg', ratio: '4 / 5', width: 2160, height: 2700, title: 'Cane dining room', meta: 'Original design, interior visualization' },
    { src: 'images/practice/I5 — 2%3.jpeg', thumbnail: 'images/practice/I5-thumb.jpg', ratio: '2 / 3', width: 2048, height: 3072, title: 'Cane dining room, detail', meta: 'Original design, interior visualization' },
    { src: 'images/practice/I6 — 4%3.jpeg', thumbnail: 'images/practice/I6-thumb.jpg', ratio: '4 / 3', width: 3000, height: 2250, title: 'Oak kitchen and dining', meta: 'Interior visualization', credit: { project: 'Five Dock House', designer: 'Stanton Architects', url: 'https://www.archdaily.com/1042195/five-dock-house-stanton-architects' } },
    { src: 'images/practice/I7 — 4%3.png', ratio: '4 / 3', width: 1376, height: 1032, title: 'Oak kitchen, detail', meta: 'Interior visualization', credit: { project: 'Five Dock House', designer: 'Stanton Architects', url: 'https://www.archdaily.com/1042195/five-dock-house-stanton-architects' } },
    { src: 'images/practice/I8 — 1%1.jpg', thumbnail: 'images/practice/I8-thumb.jpg', ratio: '1 / 1', width: 2800, height: 2800, title: 'House at dusk', meta: 'Original design, exterior visualization' },
    { src: 'images/practice/I9 — 16%9.jpg', thumbnail: 'images/practice/I9-thumb.jpg', ratio: '16 / 9', width: 3000, height: 1688, title: 'Marble kitchen', meta: 'Original design, interior visualization' },
  ],
  finalItems: [
    { src: 'images/university/R 1.jpg', thumbnail: 'images/university/R 1-thumb.jpg', width: 2000, height: 2000, ratio: '1 / 1', title: 'R1' },
    { src: 'images/university/R 2.jpg', thumbnail: 'images/university/R 2-thumb.jpg', width: 2000, height: 2000, ratio: '1 / 1', title: 'R2' },
    { src: 'images/university/R 3.jpg', thumbnail: 'images/university/R 3-thumb.jpg', width: 2000, height: 2000, ratio: '1 / 1', title: 'R3' },
  ],
}

export const UNIVERSITY_PROJECTS = [
  {
    title: 'Concept Store: Design and Execution',
    text: 'The brief: choose an inspiration and design a concept store that sells products drawn from it.',
    facts: [['Year', '2025'], ['Course', "Master's, Interior Design"], ['Software', 'AutoCAD, 3ds Max, Corona, Photoshop']],
    plans: [
      { src: 'images/university/floorplan lvl0.png', thumbnail: 'images/university/floorplan lvl0-thumb.jpg', width: 3000, height: 2143, ratio: '6035 / 4311', title: 'Floor plan, level 0' },
      { src: 'images/university/design.jpg', width: 1682, height: 1188, ratio: '1682 / 1188', title: 'Concept sketches' },
    ],
    renders: [
      { src: 'images/university/R 1.jpg', thumbnail: 'images/university/R 1-thumb.jpg', width: 2000, height: 2000, ratio: '1 / 1', title: 'Render 1', meta: 'Orange mural wall' },
      { src: 'images/university/R 2.jpg', thumbnail: 'images/university/R 2-thumb.jpg', width: 2000, height: 2000, ratio: '1 / 1', title: 'Render 2', meta: 'Juice bar' },
      { src: 'images/university/R 3.jpg', thumbnail: 'images/university/R 3-thumb.jpg', width: 2000, height: 2000, ratio: '1 / 1', title: 'Render 3', meta: 'Cosmetic products exhibition space' },
    ],
  },
  {
    title: 'SOMEF Stand: Technical Construction File',
    text: 'Deliverable: Technical file for the construction of a trade show stand',
    facts: [['Date', '25 May 2026'], ['Course', "Master's, Interior Design"], ['Software', 'AutoCAD, 3ds Max, Corona, Photoshop']],
    plans: [
      { src: 'images/university/floorplan p2.png', thumbnail: 'images/university/floorplan p2-thumb.jpg', width: 2031, height: 1326, ratio: '2031 / 1326', title: 'Floor plan' },
      { src: 'images/university/designp2.png', thumbnail: 'images/university/designp2-thumb.jpg', width: 2105, height: 1351, ratio: '2105 / 1351', title: 'Design' },
    ],
    showRenderCaptions: false,
    renders: [
      { src: 'images/university/R1 p2.jpg', thumbnail: 'images/university/R1 p2-thumb.jpg', width: 1388, height: 833, ratio: '1388 / 833', title: 'Render 1' },
      { src: 'images/university/R2 p2.jpg', thumbnail: 'images/university/R2 p2-thumb.jpg', width: 1369, height: 814, ratio: '1369 / 814', title: 'Render 2' },
      { src: 'images/university/R3 p2.jpg', thumbnail: 'images/university/R3 p2-thumb.jpg', width: 1388, height: 833, ratio: '1388 / 833', title: 'Render 3' },
      { src: 'images/university/R4 p2.jpg', thumbnail: 'images/university/R4 p2-thumb.jpg', width: 1388, height: 833, ratio: '1388 / 833', title: 'Render 4' },
      { src: 'images/university/R6 p2.jpg', thumbnail: 'images/university/R6 p2-thumb.jpg', width: 1249, height: 750, ratio: '1249 / 750', title: 'Render 6' },
    ],
  },
]

export const VIDEOS = [
  {
    title: 'Grain & Light',
    text: 'A cinematic film of a timber-lined interior',
    format: 'Vertical 9:16',
    embed: '',
    src: 'videos/24.mp4',
    poster: '',
    orientation: 'portrait',
    width: 1080,
    height: 1920,
    autoplay: true,
    muted: true,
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
