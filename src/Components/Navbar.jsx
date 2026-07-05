import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaBars } from 'react-icons/fa'
import { FaXmark } from 'react-icons/fa6'

function Navbar() {
  const [showMenu, setShowMenu] = useState(false);
  const toggleMenu = () => setShowMenu(!showMenu);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/skills', label: 'Skills' },
    { to: '/projects', label: 'Projects' },
    { to: '/experience', label: 'Experience' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <nav className='fixed top-0 left-0 w-full z-50 bg-dark-100/90 backdrop-blur-sm py-4 px-8 shadow-lg'>
      <div className="container mx-auto flex justify-between items-center">
        <div>
          <Link to='/' className='text-3xl font-bold text-white flex items-center gap-1'>
            Sunil <span className='text-purple'>Prajapati</span>
            <div className='w-2 h-2 bg-purple rounded-full mt-3'></div>
          </Link>
        </div>

        {/* Desktop Links */}
        <div className='hidden md:flex space-x-10'>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className='text-white/80 transition duration-300 hover:text-purple font-medium'
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile Button */}
        <div className='md:hidden z-50'>
          {showMenu ? (
            <FaXmark onClick={toggleMenu} className='text-2xl cursor-pointer text-white' />
          ) : (
            <FaBars onClick={toggleMenu} className='text-2xl cursor-pointer text-white' />
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {showMenu && (
        <div className='md:hidden fixed inset-0 bg-dark-100/95 h-screen p-4 flex flex-col space-y-6 text-center justify-center items-center z-40'>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={toggleMenu}
              className='text-2xl text-white/80 transition duration-300 hover:text-purple'
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}

export default Navbar