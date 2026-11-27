// Add your finished images and videos to public/images and public/videos.
// Keep the file names here in sync with the files you send later.
export const SITE = {
  name: 'Zied Turki',
  role: "Interior design, Master's candidate",
  place: 'Tunisia',
  email: 'your@email.com',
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
  intro: 'Visualization work from my freelance studio, QuadLine Design: interior and architectural 3D renders for real briefs.',
  items: [
    { src: 'images/practice/01.jpg', title: 'Project name', meta: 'Residential interior' },
    { src: 'images/practice/02.jpg', title: 'Project name', meta: 'Residential interior' },
    { src: 'images/practice/03.jpg', title: 'Project name', meta: 'Commercial interior' },
    { src: 'images/practice/04.jpg', title: 'Project name', meta: 'Exterior' },
    { src: 'images/practice/05.jpg', title: 'Project name', meta: 'Residential interior' },
    { src: 'images/practice/06.jpg', title: 'Project name', meta: 'Commercial interior' },
  ],
}

export const UNIVERSITY = {
  title: 'Project title',
  text: 'Two or three sentences: the brief, the site, and the main idea behind your design.',
  facts: [['Year', '2026'], ['Course', "Master's, Interior Design"], ['Software', '3ds Max, Corona']],
  plans: [
    { src: 'images/university/plan-01.jpg', title: 'Floor plan, level 0' },
    { src: 'images/university/plan-02.jpg', title: 'Floor plan, level 1' },
  ],
  renders: [
    { src: 'images/university/render-01.jpg', title: 'Render 1', meta: 'Space name' },
    { src: 'images/university/render-02.jpg', title: 'Render 2', meta: 'Space name' },
    { src: 'images/university/render-03.jpg', title: 'Render 3', meta: 'Space name' },
  ],
}

export const VIDEOS = [
  {
    title: 'Video title',
    text: 'What the video shows and what it was made for.',
    embed: '',
    src: '',
    poster: '',
    tools: ['3ds Max', 'Corona Renderer', 'Editing software'],
    steps: ['Modelled the space from the plans.', 'Set up materials and lighting.', 'Rendered the frames.', 'Edited the sequence and added sound.'],
  },
]
