export const blogsData = [
  {
    id: 1,
    slug: "when-ai-builds-everything-design-makes-it-different",
    title: "When AI Builds Everything, Design Makes It Different.",
    description: "The easier it becomes to build digital products with AI, the harder it becomes to make them feel different. How thoughtful UI and experience design set products apart.",
    image: "/blog/when-ai-builds-everything-cartoon.jpg",
    link: "/blogs/when-ai-builds-everything-design-makes-it-different",
    category: "Design & AI",
    date: "October 2026",
    readTime: "6 min read",
    author: {
      name: "Chandan Pargi",
      role: "MERN Stack Developer & UI Enthusiast",
      avatar: "/profile.jpg"
    },
    excerpt: "The easier it becomes to build digital products, the harder it becomes to make them feel different. If AI can help everyone build almost anything, what will make one product stand out from another?",
  },
  {
    id: 2,
    slug: "if-ai-can-build-your-frontend-what-makes-you-valuable",
    title: "If AI Can Build Your Frontend, What Exactly Makes You Valuable?",
    description: "When AI can generate interfaces in minutes, the value of an engineer shifts from writing UI components to deep backend architecture, system design, and solving hard engineering problems.",
    image: "/blog/if-ai-can-build-your-frontend-cartoon.jpg",
    link: "/blogs/if-ai-can-build-your-frontend-what-makes-you-valuable",
    category: "Architecture & Backend",
    date: "October 2026",
    readTime: "8 min read",
    author: {
      name: "Chandan Pargi",
      role: "MERN Stack Developer & Software Engineer",
      avatar: "/profile.jpg"
    },
    excerpt: "What happens when AI can build your frontend in minutes? The value of a developer has never been about lines of code—it has always been about the problems you can solve.",
  },
  {
    id: 3,
    slug: "your-current-skills-might-not-be-enough-for-tomorrow",
    title: "Your Current Skills Might Not Be Enough for Tomorrow.",
    description: "The biggest mistake developers can make right now is assuming that the skills that helped them get started will automatically keep them relevant in the future. How to stay ahead in the AI era.",
    image: "/blog/your-current-skills-cartoon.jpg",
    link: "/blogs/your-current-skills-might-not-be-enough-for-tomorrow",
    category: "Career & Engineering",
    date: "October 2026",
    readTime: "7 min read",
    author: {
      name: "Chandan Pargi",
      role: "MERN Stack Developer & Software Engineer",
      avatar: "/profile.jpg"
    },
    excerpt: "The question is no longer just how much code you can write. It's how much you understand, what problems you can solve, and how effectively you can use the tools available to you.",
  },
  {
    id: 4,
    slug: "top-10-javascript-concepts-every-beginner-must-know",
    title: "Top 10 JavaScript Concepts Every Beginner Must Know",
    description: "If you're starting your journey in JavaScript, there are a few core concepts you must understand for modern web development.",
    image: "/blog/blog4.jpg",
    link: "https://rx-blogs.vercel.app/blog/6893452b7106b9e21f4ebc34",
    category: "JavaScript",
    date: "2025",
    readTime: "4 min read",
  },
  {
    id: 5,
    slug: "the-state-of-frontend-development-in-2025",
    title: "The State of Frontend Development in 2025 , What You Should Learn Next ?",
    description: "The frontend development landscape in 2025 is more dynamic than ever. With continuous evolutions in frameworks, tooling, and AI.",
    image: "/blog/blog5.png",
    link: "https://rx-blogs.vercel.app/blog/6893468a7106b9e21f4ebc58",
    category: "Frontend",
    date: "2025",
    readTime: "5 min read",
  },
];

export const getBlogBySlug = (slug) => {
  return blogsData.find((b) => b.slug === slug);
};
