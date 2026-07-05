import React from 'react'
import { motion } from 'framer-motion'
import { assets, aboutInfo } from '../assets/assets'

const AboutPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className='py-20 bg-dark-200 min-h-screen'
    >
      <div className='container mx-auto px-6'>
        <h2 className='text-3xl text-center font-semibold mb-4'>About <span className='text-purple'>Me</span></h2>
        <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>Get to know more about my background and passion</p>

        <div className='flex flex-col md:flex-row items-center gap-12'>
          <div className='md:w-1/2 rounded-2xl overflow-hidden'>
            <img className='w-full h-full object-cover' src={assets.profileImg} alt="profileImg" />
          </div>

          <div className='md:w-1/2'>
            <h3 className='text-2xl font-semibold mb-6'>My journey</h3>
            <p className='text-gray-300 mb-6'>
              I'm a Computer Science graduate passionate about developing with clean code and always eager to learn new things.
            </p>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              {aboutInfo.map((data, index) => (
                <div key={index} className='bg-dark-300 rounded-2xl p-6 hover:-translate-y-2 transition-transform duration-300 cursor-pointer'>
                  <div className='text-purple text-4xl mb-4'><data.icon /></div>
                  <h3 className='text-xl font-semibold mb-3'>{data.title}</h3>
                  <p className='text-gray-400'>{data.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default AboutPage