import { motion } from 'framer-motion'
import React from 'react'

const Contact = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeInOut' }}
            viewport={{ once: false, amount: 0.2 }}
            id='contact'
            className='py-20 bg-dark-200'
        >
            <div className='container mx-auto px-6'>
                <h2 className='text-3xl font-bold text-center mb-4'>
                    Get In <span className='text-purple'>Touch</span>
                </h2>
                <p className='text-gray-400 text-cente max-w-2xl mx-auto mb-16'>
                    Have a project in mind or want to collobarote? let's talk!
                </p>
                <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto'>

                        {/* contact form */}
                    <div>
                        <form className='space-y-6'>
                            <div>
                                <label htmlFor="name" className='block text-gray-300 mb-2'>Your Name</label>
                                <input type="text" name="name" 
                                placeholder='Enter your name!'
                                className='w-full bg-dark-400 border border-dark-400 rounded-lg px-4 py-3 outline-none' />
                            </div>

                            <div>
                                <label htmlFor="email" className='block text-gray-300 mb-2'>Email Adress</label>
                                <input type="email" name="email"
                                placeholder='Enter your email address!' className='w-full bg-dark-400 border border-dark-400 rounded-lg px-4 py-3 outline-none' />
                            </div>

                            <div>
                                <label htmlFor="message" className='block text-gray-300 mb-2'>Your Message</label>
                                <input type="email" name="name" 
                                placeholder='Enter youe messages!'
                                className='w-full bg-dark-400 border border-dark-400 rounded-lg px-4 py-3 outline-none' />
                            </div>

                            <button type='submit' className='w-full px-6 py-3 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300 cursor-pointer'>
                                Send
                            </button>
                        </form>
                    </div>
                </div>

            </div>

        </motion.div>
    )
}

export default Contact