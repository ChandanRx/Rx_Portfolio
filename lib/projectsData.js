export const projectsData = [
  {
    slug: 'plays-go-sports-matchmaking',
    image: '/work/playswoo.png',
    category: 'Next.js',
    name: 'Play Woo — Find, Play, Connect',
    description:
      'Hyperlocal sports community and live cricket scoring platform built with Next.js 14, Socket.IO, WebRTC voice calls, Leaflet, and TanStack Query.',
    longDescription:
      'Play Woo (Playswoo) is a hyperlocal sports community and live cricket scoring platform built with Next.js 14 (App Router), React 18, Tailwind CSS, TanStack React Query, Zustand, Socket.IO, WebRTC, and Leaflet. Players can discover nearby matches with map directions, run CricHeroes-style ball-by-ball live cricket scoring (ProScorerModal), manage tournaments and points tables, and connect via real-time chat and peer-to-peer WebRTC voice calls.',
    techStack: ['Next.js 14', 'React 18', 'Socket.IO', 'WebRTC', 'Leaflet', 'TanStack Query', 'Zustand', 'Tailwind CSS', 'Framer Motion', 'Cloudinary'],
    highlights: [
      'Hyperlocal sports feed with quick filters, categories, and interactive Leaflet map directions',
      'Live Cricket Scorer (ProScorerModal) with ball-by-ball scoring, Free Hit, Run Out, and celebrations',
      'Tournaments & Squads management with schedules, points tables, and authorized scorers',
      'Real-time Socket.IO chat, peer-to-peer WebRTC voice calls, and Google OAuth + HttpOnly refresh rotation',
    ],
    role: 'Full-Stack Developer',
    year: '2026',
    link: 'https://playsgo.vercel.app',
    github: 'https://github.com/ChandanRx/Rx_PlaysGo',
    featured: true,
  },
  {
    slug: 'alpha-sports-management-portal',
    image: '/work/alpha-sports.png',
    category: 'Full Stack',
    name: 'Alpha Sports Management Portal',
    description:
      'MERN stack student registration and school sports event platform with admin approval, 16-player team slot tracking, event scheduling, and photo gallery.',
    longDescription:
      'AlphaSchool is a comprehensive MERN stack sports administration portal for schools and academies. Students can register for sports teams and matches online, while admins can approve/reject signups, manage 16-player team rosters with live slot tracking, schedule events, and showcase event highlights in a photo gallery.',
    techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS', 'Framer Motion', 'JWT'],
    highlights: [
      'Student sports registration with instant Admin Dashboard approve/reject controls',
      'Team management with max player caps (e.g. 16-player cricket roster & pending slots)',
      'Sports event scheduling and dedicated event photo gallery',
      'JWT & session-based authentication with responsive Framer Motion UI',
    ],
    role: 'Full-Stack Developer',
    year: '2025',
    link: 'https://alphaschool-theta.vercel.app/',
    github: 'https://github.com/ChandanRx/Rx-Alphaschool-Portal',
    featured: true,
  },
  {
    slug: 'rx-blogs-platform',
    image: '/work/rx-blogs.png',
    category: 'Full Stack',
    name: 'Rx Blogs Platform',
    description:
      'A full-stack blogging platform for sharing articles, tutorials, and project updates with responsive reading experience.',
    longDescription:
      'Rx Blogs is a full-stack publishing platform built on the MERN stack. Authors can write, edit, and publish technical articles with rich formatting, while readers enjoy fast category filtering, clean typography, and responsive layouts.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'REST API'],
    highlights: [
      'Full CRUD article publishing workflow with rich text support',
      'Clean, distraction-free reading layout optimized for mobile and desktop',
      'Category tagging and instant client-side search filtering',
      'Persistent backend storage with MongoDB and Express REST APIs',
    ],
    role: 'Full-Stack Developer',
    year: '2025',
    link: 'https://rx-blogs.vercel.app/',
    github: 'https://github.com/ChandanRx/Rx_Blogs_MERN',
    featured: true,
  },
  {
    slug: 'brewblend-coffee-experience',
    image: '/work/brewblend.png',
    category: 'Full Stack',
    name: 'BrewBlend Coffee Experience',
    description:
      'Full-stack café ordering & management app with Zomato-style guest cart sync, Razorpay checkout, Leaflet live order tracking, and Admin Dashboard.',
    longDescription:
      'BrewBlend is a modern full-stack coffee shop web application built with React 19, Node.js, Express 5, and MongoDB. It features a Zomato-style guest browsing & cart flow that syncs on sign-in, Razorpay online checkout with HMAC-SHA256 verification, saved delivery addresses with OpenStreetMap Nominatim location detection, an interactive Leaflet live order tracker, and an Admin Dashboard with Recharts analytics.',
    techStack: ['React 19', 'Node.js', 'Express 5', 'MongoDB', 'Razorpay', 'Leaflet', 'Tailwind CSS', 'Framer Motion', 'Cloudinary'],
    highlights: [
      'Zomato-style guest browsing & cart flow with automatic sync upon JWT sign-in',
      'Razorpay online checkout (HMAC-SHA256 verified) + COD & saved addresses',
      'Interactive Leaflet live map order tracker with moving rider marker and ETA',
      'Admin Dashboard with Recharts analytics, product CRUD, orders & delivery partner assignment',
    ],
    role: 'Full-Stack Developer',
    year: '2026',
    link: 'https://brewblend.vercel.app/',
    github: 'https://github.com/ChandanRx/Rx_BrewBlend',
    featured: true,
  },
  {
    slug: 'nexora-ecommerce',
    image: '/work/nexora.png',
    category: 'React',
    name: 'Nexora',
    description:
      'An e-commerce web app built with React integrating dual product APIs with cart and product filtering.',
    longDescription:
      'Nexora is a modern e-commerce storefront built with React that aggregates products from multiple REST APIs, featuring category filtering, detailed product views, and a responsive shopping cart experience.',
    techStack: ['React.js', 'REST APIs', 'Tailwind CSS', 'Context API'],
    highlights: [
      'Aggregates and normalizes product catalogs from two external APIs',
      'Interactive shopping cart with quantity controls and live totals',
      'Category filtering and responsive product grid',
    ],
    role: 'Frontend Developer',
    year: '2024',
    link: 'https://rxaurashop.vercel.app/',
    github: 'https://github.com/ChandanRx/Rx_Nexora',
    featured: false,
  },
  {
    slug: 'sharefilesy',
    image: '/work/sharefilesy.png',
    category: 'Full Stack',
    name: 'ShareFilesy',
    description:
      'A file-sharing web app deployed on Vercel for easy uploading and sharing of files.',
    longDescription:
      'ShareFilesy streamlines quick file transfers with drag-and-drop uploads, instant shareable links, and a clean, minimal interface designed for speed.',
    techStack: ['Next.js', 'Node.js', 'File Upload', 'Vercel'],
    highlights: [
      'Drag-and-drop file upload with progress feedback',
      'Instant shareable download links',
      'Lightweight, responsive UI deployed on Vercel',
    ],
    role: 'Full-Stack Developer',
    year: '2024',
    link: 'https://sharefilesy.vercel.app/',
    github: 'https://github.com/ChandanRx/Rx_Sharifly_Client',
    featured: false,
  },
  {
    slug: 'rx-flix',
    image: '/work/rx-flix.png',
    category: 'React',
    name: 'Rx Flix',
    description:
      'A movie discovery platform to rate titles and manage a personal watchlist using the OMDb API.',
    longDescription:
      'Rx Flix is a movie and series explorer powered by the OMDb API. Users can search titles, inspect ratings and cast metadata, and save favorites to a persistent personal watchlist.',
    techStack: ['React.js', 'OMDb API', 'LocalStorage', 'CSS'],
    highlights: [
      'Real-time movie search powered by the OMDb API',
      'Personal watchlist with persistent browser storage',
      'Star rating and detailed synopsis views',
    ],
    role: 'Frontend Developer',
    year: '2024',
    link: 'https://rxflix-movies.vercel.app/',
    github: 'https://github.com/ChandanRx/Rx-Flix-Movies',
    featured: false,
  },
  {
    slug: 'rx-nexus',
    image: '/work/rx-nexus.png',
    category: 'React',
    name: 'Rx Nexus',
    description:
      'A game discovery app to search titles, inspect game details, and track favorites.',
    longDescription:
      'Rx Nexus is a sleek gaming catalog app that lets players search across genres, view ratings and release details, and curate their personal favorites list.',
    techStack: ['React.js', 'Gaming API', 'Tailwind CSS'],
    highlights: [
      'Fast game search with genre and platform metadata',
      'Favorites list for bookmarking upcoming and played titles',
      'Dark-first gaming aesthetic with responsive cards',
    ],
    role: 'Frontend Developer',
    year: '2024',
    link: 'https://rxnexus13.vercel.app/',
    github: 'https://github.com/ChandanRx/RxNexus_Games',
    featured: false,
  },
  {
    slug: 'expensify-web',
    image: '/work/expensify.png',
    category: 'React',
    name: 'Expensify',
    description:
      'An expense tracker React app with visual spending graphs and a clean financial dashboard.',
    longDescription:
      'Expensify is a web-based personal finance tracker featuring interactive charts, category breakdowns, and an intuitive UI for keeping monthly budgets on track.',
    techStack: ['React.js', 'Charts / Graphs', 'Tailwind CSS', 'LocalStorage'],
    highlights: [
      'Interactive spending graphs and category breakdowns',
      'Add, categorize, and manage expenses in real time',
      'Responsive dashboard UI with clear financial summaries',
    ],
    role: 'Frontend Developer',
    year: '2024',
    link: 'https://expensifyrx13.vercel.app',
    github: 'https://github.com/ChandanRx/Rx_Expensify',
    featured: false,
  },
]

export const featuredProjects = projectsData.filter((p) => p.featured)

export const getProjectBySlug = (slug) =>
  projectsData.find((p) => p.slug === slug)
