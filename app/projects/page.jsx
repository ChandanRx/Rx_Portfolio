'use client'
import ProjectCard from '@/components/ProjectCard'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { projectsData } from '@/lib/projectsData'
import React, { useState } from 'react'

const uniqueCategories = ["all projects", ...new Set(projectsData.map((item) => item.category))]

const Projects = () => {
  const [categories, setCategories] = useState(uniqueCategories)
  const [category, setCategory] = useState('all projects')

  const filteredProjects = projectsData.filter((project) => {
    return category === 'all projects' ? project : project.category === category;
  })
  return (
    <section className='min-h-screen pt-12'>
      <div className='max-w-screen-xl mx-auto px-4'>
        <h2 className="text-3xl md:text-4xl font-bold relative w-max flex items-center justify-between gap-x-3 before:bg-[url('/dots-light.svg')] dark:before:bg-[url('/dots-dark.svg')] before:bg-no-repeat before:bg-center before:w-[24px] before:h-[24px] mb-10 md:mb-14 text-center mx-auto">
          All Projects
        </h2>

        <Tabs defaultValue={category} className='mb-24 xl:mb-48'>
          <TabsList className='flex flex-wrap md:flex-nowrap items-center justify-center w-full md:w-max max-w-full h-auto gap-1 p-1.5 mb-12 mx-auto md:border dark:border-none'>
            {categories.map((category, index) => {
              return (
                <TabsTrigger
                  onClick={() => setCategory(category)}
                  key={index}
                  value={category}
                  className='capitalize whitespace-nowrap px-4 py-2'
                >
                  {category}
                </TabsTrigger>
              )
            })}
          </TabsList>
          <div className='text-lg xl:mt-8 grid grid-cols-1 lg:grid-cols-3 gap-4'>
            {filteredProjects.map((project, index) => {
              return (
                <TabsContent value={category} key={index}>
                  <ProjectCard projects={project} />
                </TabsContent>
              )
            })}
          </div>
        </Tabs>
      </div>
    </section>
  )
}

export default Projects