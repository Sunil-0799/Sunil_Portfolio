import React from 'react'
import Hero from '../Components/Hero'
import About from './About'
import Skills from './Skills'
import Project from './Projects'
import Experience from './Experience'
import Contact from './Contact'

const Home = () => {
  return (
    <div>
      <Hero />
      {/* If i want to show all the pages in that section then, we should import it*/}
      <About />
      <Skills />
      <Project />
      <Experience />
      <Contact />
    </div>
  )
}

export default Home