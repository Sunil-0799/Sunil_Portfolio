import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const Hero = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
      viewport={{ once: true }}
      className='min-h-[80vh] flex items-center bg-linear-to-r from-dark-100 via-dark-300 to-dark-100'
    >
      <div className='container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10'>
        
        {/* Left Side */}
        <div className='md:w-1/2 mb-10 md:mb-0'>
          <h1 className='text-4xl md:text-6xl font-bold mb-4 text-white'>
            Hi, I'm <span className='text-purple'>Sunil Prajapati</span>
          </h1>
          <h2 className='text-2xl md:text-4xl font-semibold mb-6 text-purple typewriter'>Full Stack Developer </h2>
          <p className='text-lg text-gray-300 mb-10'>I create stunning web experiences with modern technologies and innovative design.</p>

          <div className='flex flex-wrap gap-4'>
            <Link to='/projects' className='px-6 py-4 bg-purple text-white rounded-lg font-medium hover:bg-purple-700 transition duration-300'>
              View Work
            </Link>
            
            {/* CV Download Button */}
            <a 
              href='/resume.pdf' 
              download='Sunil_Prajapati_CV.pdf' 
              className='px-6 py-4 bg-white text-dark-100 rounded-lg font-medium hover:bg-gray-200 transition duration-300 text-center'
            >
              Cerificate
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className='md:w-1/2 flex justify-center'>
          <div className='flex items-center justify-center relative w-90 h-90 md:w-96 md:h-96 rounded-tr-[40%] rounded-bl-[40%] bg-purple-300'>
            <img 
              className='absolute w-64 h-80 md:w-72 md:h-90 rounded-4xl object-cover transition-all duration-300 hover:shadow-[5px_5px_15px_rgba(0,0,0,0.4)]'
              src={assets.profileImg} 
              alt="Sunil Prajapati" 
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Hero