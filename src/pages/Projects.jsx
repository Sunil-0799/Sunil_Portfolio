import { motion } from 'framer-motion'
import React from 'react'
import { projects } from '../assets/assets'
import ProjectCard from '../Components/ProjectCard'
import { FaArrowRight } from 'react-icons/fa'

const Projects = () => {
  return (
    <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, ease: 'easeInOut' }}
    viewport={{ once: false, amount:0.2 }}
    id='projects'
    className='py-20 bg-dark-200'
    >
        <div className='container mx-auto px-6'>
            <h2 className='text-3xl font-bold text-center mb-4'>
                My <span className='text-purple'>Projects</span>
            </h2>
            <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>
                A selection of my recent work
            </p>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-w-6xl mx-auto'>
                {/* Projects Card */}

                {
                    projects.map((project,index) => {
                        return (
                            <ProjectCard key={index} {...project} />
                        )
                    })
                }

            </div>

            <div className='text-center mt-12'>
                <a href="#" className='inline-flex itmes-center px-6 py-3 border borde-purple rounded-lg font-medium hover:bg-purple/20 transition duration-300'>
                    <span>View More Projects</span>
                    <FaArrowRight className='mt-1.5 ml-2' />
                </a>
            </div>
        </div>

    </motion.div>
  )
}

export default Projects