/**
 * Portfolio grid data
 * - mediaType: 'video' or 'image'
 * - media: array of video/image paths from /public
 */
export const portfolioProjects = [
  {
    mediaType: 'image',
    media: [
      '/images/babylon1.png',
      '/images/babylon2.png',
      '/images/babylon3.png',
      '/images/babylon4.png',
      '/images/babylon5.png',
    ],
    title: 'Echos Of Babylon VR Experience',
    subtitle:
      'An immersive VR game set in ancient Babylon, designed to bring history, storytelling, and worldbuilding together in an educational interactive experience.',
    tags: [
      { label: 'Unity', color: '#FFFFFF' },
      { label: 'VR', color: '#8B5CF6' },
      { label: 'Game Design', color: '#EC4899' },
      { label: '3D', color: '#22D3EE' },
      { label: 'Worldbuilding', color: '#F59E0B' },
    ],
    borderColor: '#8B5CF6',
    gradient: 'linear-gradient(225deg, #8B5CF6, #120a1c)',
  },
  {

    
    mediaType: 'video',
    media: [
      '/videos/laravel1.mp4',
      '/videos/laravel2.mp4',
    ],
    title: 'Project ArtNation',
    subtitle:
      'A creative community platform built with Laravel, focused on sharing work, connecting with others, and creating a smooth full-stack experience.',
    tags: [
      { label: 'Laravel', color: '#FF2D20' },
      { label: 'PHP', color: '#777BB4' },
      { label: 'Filament', color: '#F59E0B' },
      { label: 'MySQL', color: '#00758F' },
    ],
    borderColor: '#b06a8f',
    gradient: 'linear-gradient(145deg, #b06a8f, #1a1020)',
  },
  {
    mediaType: 'video',
    media: [
      '/videos/planner1.mp4',
      '/videos/planner2.mp4',
    ],
    title: 'Travel Planner',
    subtitle:
      'A trip planning app made to organize adventures in a clear and visual way, with a focus on structure, ease, and a better travel experience.',
    tags: [
      { label: 'React', color: '#61DAFB' },
      { label: 'SPA', color: '#38BDF8' },
      { label: 'MongoDB', color: '#47A248' },
      { label: 'REST API', color: '#F97316' },
    ],
    borderColor: '#3B82F6',
    gradient: 'linear-gradient(145deg, #3B82F6, #0c1520)',
  },
  {
    mediaType: 'video',
    media: [
      '/videos/webshop1.mp4',
      '/videos/webshop2.mp4',
      '/videos/webshop3.mp4',
    ],
    title: 'Handmade Bag Webshop',
    subtitle:
      'An e-commerce concept for handmade bags, with a polished shopping flow, product discovery, and a warm, user-friendly storefront experience.',
    tags: [
      { label: 'Full stack', color: '#A855F7' },
      { label: 'E-commerce', color: '#EC4899' },
      { label: 'UX/UI', color: '#22D3EE' },
    ],
    borderColor: '#10B981',
    gradient: 'linear-gradient(180deg, #10B981, #0a1814)',
  },
  
  {
    mediaType: 'video',
    media: [
      '/videos/docweb1.mp4',
      '/videos/docweb2.mp4',
      '/videos/docweb3.mp4',
    ],
    title: 'MediLotus: Patient Portal',
    subtitle:
      'A healthcare platform concept with patient and doctor flows, focused on clarity, accessibility, and creating a more thoughtful digital experience.',
    tags: [
      { label: 'Healthcare UX', color: '#14B8A6' },
      { label: 'Web Design', color: '#06B6D4' },
      { label: 'UI Design', color: '#818CF8' },
    ],
    borderColor: '#06B6D4',
    gradient: 'linear-gradient(135deg, #06B6D4, #061a20)',
  },
  {
    mediaType: 'video',
    media: [
      '/videos/travelapp1.mp4',
      '/videos/travelapp2.mp4',
      '/videos/travelapp3.mp4',
    ],
    title: 'Traveled',
    subtitle:
      'A travel app concept focused on exploration, planning, and helping users move through their journey in a smooth and intuitive way.',
    tags: [
      { label: 'App Design', color: '#FBBF24' },
      { label: 'Travel', color: '#34D399' },
      { label: 'UX/UI', color: '#FF61F6' },
    ],
    borderColor: '#F59E0B',
    gradient: 'linear-gradient(165deg, #F59E0B, #1a1408)',
  },
]