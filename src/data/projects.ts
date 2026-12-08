
import type { Project } from '../types/project'

import thumbnail1 from '../assets/images/th-1.jpg'
import thumbnail2 from '../assets/images/th-2.jpg'
import thumbnail3 from '../assets/images/th-3.jpg'
import thumbnail4 from '../assets/images/th-4.png'
import thumbnail5 from '../assets/images/th-5.jpg'
import thumbnail6 from '../assets/images/th-6.jpg'

import videoThumbnail1 from '../assets/images/vid th-1.jpg'
import videoThumbnail2 from '../assets/images/vid th-2.jpg'
import videoThumbnail3 from '../assets/images/vid th-3.jpg'

// Temporarily disabled until video files are available
// import video1 from '../assets/videos/vid 1.mp4'
// import video2 from '../assets/videos/vid 2.mp4'
// import video3 from '../assets/videos/vid 3.mp4'

export const projects: Project[] = [
  {
    id: 'visual-storytelling',
    title: 'Visual Storytelling',
    category: 'Creative Editing',
    year: '2026',
    description:
      'A cinematic editing concept focused on pacing, atmosphere, and visual storytelling.',
    accent: '#B7FF35',
    thumbnail: thumbnail1,
    featured: true,
  },
  {
    id: 'beyond-the-frame',
    title: 'Beyond the Frame',
    category: 'Commercial Editing',
    year: '2026',
    description:
      'A commercial-style project built around strong visuals and a clear creative direction.',
    accent: '#A78BFA',
    thumbnail: thumbnail2,
    featured: true,
  },
  {
    id: 'motion-in-focus',
    title: 'Motion in Focus',
    category: 'Social Media Content',
    year: '2026',
    description:
      'Fast-paced content designed to capture attention and keep viewers engaged.',
    accent: '#38BDF8',
    thumbnail: thumbnail3,
    featured: true,
  },
  {
    id: 'cinematic-frames',
    title: 'Cinematic Frames',
    category: 'Cinematic Editing',
    year: '2026',
    description:
      'A visual experiment exploring atmosphere, composition, and cinematic rhythm.',
    accent: '#F59E0B',
    thumbnail: '',
    featured: false,
  },
  {
    id: 'the-big-picture',
    title: 'The Big Picture',
    category: 'Visual Production',
    year: '2026',
    description:
      'A creative project combining striking imagery, dynamic pacing, and a cohesive visual identity.',
    accent: '#F472B6',
    thumbnail: videoThumbnail1,
    featured: true,
    // videoUrl: video1,
  },
  {
    id: 'after-the-cut',
    title: 'After the Cut',
    category: 'Short-Form Editing',
    year: '2026',
    description:
      'A short-form editing concept built around engaging sequences and strong visual impact.',
    accent: '#FB923C',
    thumbnail: videoThumbnail2,
    featured: true,
    // videoUrl: video2,
  },
  {
    id: 'visual-frequency',
    title: 'Visual Frequency',
    category: 'Music Video Editing',
    year: '2026',
    description:
      'An energetic editing concept connecting music, movement, and visuals into one experience.',
    accent: '#2DD4BF',
    thumbnail: videoThumbnail3,
    featured: true,
    // videoUrl: video3,
  },
]

export const featuredProjects = projects.filter(
  (project) => project.featured,
)

export const heroSlides: Project[] = [
  ...featuredProjects,
  {
    id: 'hero-preview-04',
    title: 'Project Preview 04',
    category: 'Selected Work',
    year: '2026',
    description: 'Additional portfolio preview.',
    accent: '#B7FF35',
    thumbnail: thumbnail4,
    featured: false,
  },
  {
    id: 'hero-preview-05',
    title: 'Project Preview 05',
    category: 'Selected Work',
    year: '2026',
    description: 'Additional portfolio preview.',
    accent: '#B7FF35',
    thumbnail: thumbnail5,
    featured: false,
  },
  {
    id: 'hero-preview-06',
    title: 'Project Preview 06',
    category: 'Selected Work',
    year: '2026',
    description: 'Additional portfolio preview.',
    accent: '#B7FF35',
    thumbnail: thumbnail6,
    featured: false,
  },
]
