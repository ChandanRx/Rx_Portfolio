'use client'

import Image from "next/image"
import Link from "next/link"
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/pagination'
import { Pagination } from 'swiper/modules'

import { Card, CardDescription, CardHeader, CardTitle } from './ui/card'

const blogsData = [
  {
    id: 1,
    title: "When AI Builds Everything, Design Makes It Different.",
    description: "The easier it becomes to build digital products with AI, the harder it becomes to make them feel different. Why intentional UI and UX design matter more than ever.",
    image: "/blog/when-ai-builds-everything-cartoon.jpg",
    link: "/blogs/when-ai-builds-everything-design-makes-it-different" 
  },
  {
    id: 2,
    title: "If AI Can Build Your Frontend, What Exactly Makes You Valuable?",
    description: "When AI can generate interfaces in minutes, the value of an engineer shifts from writing UI components to deep backend architecture, system design, and solving hard engineering problems.",
    image: "/blog/if-ai-can-build-your-frontend-cartoon.jpg",
    link: "/blogs/if-ai-can-build-your-frontend-what-makes-you-valuable"            
  },
  {
    id: 3,
    title: "Your Current Skills Might Not Be Enough for Tomorrow.",
    description: "The biggest mistake developers can make right now is assuming that the skills that helped them get started will automatically keep them relevant in the future. How to stay ahead in the AI era.",
    image: "/blog/your-current-skills-cartoon.jpg",
    link: "/blogs/your-current-skills-might-not-be-enough-for-tomorrow" 
  },
  {
    id: 4,
    title: "Top 10 JavaScript Concepts Every Beginner Must Know",
    description: "If you're starting your journey in JavaScript, there are a few core concepts you must understand",
    image: "/blog/blog4.jpg",
    link: "https://rx-blogs.vercel.app/blog/6893452b7106b9e21f4ebc34"    
  },
  {
    id: 5,
    title: "The State of Frontend Development in 2025 , What You Should Learn Next ?",
    description: "The frontend development landscape in 2025 is more dynamic than ever. With continuous",
    image: "/blog/blog5.png",
    link: "https://rx-blogs.vercel.app/blog/6893468a7106b9e21f4ebc58"          
  },
]


const Blogs = () => {
  return (
    <section className="py-20" id="blogs">
      <div className="max-w-screen-xl mx-auto px-4">
         <h2 className="text-3xl md:text-4xl font-bold relative w-max flex items-center justify-between gap-x-3 before:bg-[image:url('/dots-light.svg')] dark:before:bg-[image:url('/dots-dark.svg')] before:bg-no-repeat before:bg-center before:w-[24px] before:h-[24px] mb-10 md:mb-14 text-center mx-auto">
          Blogs
        </h2>

        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={24}
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 1.2 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-10"
        >
          {blogsData.map((blog, index) => (
  <SwiperSlide key={index}>
    <Link
      href={blog.link}
      target={blog.link.startsWith('http') ? '_blank' : '_self'}
      rel={blog.link.startsWith('http') ? 'noopener noreferrer' : undefined}
      className="block h-full"
    >
      <Card className="rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 bg-[#fefbac] dark:bg-[#121212] dark:border-white/10 h-full flex flex-col cursor-pointer group">
        <CardHeader className="p-0 overflow-hidden">
          <Image
            src={blog.image}
            alt={blog.title}
            width={500}
            height={250}
            className="w-full h-[200px] object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </CardHeader>
        <div className="p-5 flex flex-col justify-between flex-grow">
          <CardTitle className="text-lg md:text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
            {blog.title}
          </CardTitle>
          <CardDescription className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3">
            {blog.description}
          </CardDescription>
        </div>
      </Card>
    </Link>
  </SwiperSlide>
))}

        </Swiper>
      </div>
    </section>
  )
}

export default Blogs
