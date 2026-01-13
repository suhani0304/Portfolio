import React, { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { Link } from 'react-scroll'

const Navbar = () => {
  const [nav, setNav] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const handleClick = () => setNav(!nav)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { id: 1, link: 'home' },
    { id: 2, link: 'about' },
    { id: 3, link: 'skills' },
    { id: 4, link: 'projects' },
    { id: 5, link: 'contact' },
  ]

  return (
    <nav
      className={`fixed w-full h-20 flex items-center justify-between px-8 text-white z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-gray-900/80 backdrop-blur-xl border-b border-white/10 shadow-2xl'
          : 'bg-transparent'
      }`}
    >
      <div className="relative group cursor-pointer">
        <Link to="home" smooth duration={500}>
          <div className="text-2xl font-bold">
            <span className="text-white">Suhani</span>
            <span className="text-gradient"> Desai</span>
          </div>
          <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300"></div>
        </Link>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center space-x-2">
        {links.map(({ id, link }) => (
          <li key={id}>
            <Link to={link} smooth duration={500}>
              <div className="relative group px-4 py-2 cursor-pointer">
                <span className="capitalize font-medium text-gray-300 group-hover:text-white transition-colors duration-200">
                  {link}
                </span>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300"></div>
              </div>
            </Link>
          </li>
        ))}
        
        {/* CTA Button */}
        <li>
          <Link to="contact" smooth duration={500}>
            <button className="ml-4 px-6 py-2 bg-gradient-to-r from-primary to-secondary rounded-lg font-medium hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:-translate-y-0.5">
              Hire Me
            </button>
          </Link>
        </li>
      </ul>

      {/* Hamburger */}
      <div onClick={handleClick} className="md:hidden cursor-pointer z-10 hover:scale-110 transition-transform">
        {!nav ? <Menu size={28} /> : <X size={28} />}
      </div>

      {/* Mobile Menu */}
      <div
        className={`${
          !nav ? 'translate-x-full' : 'translate-x-0'
        } md:hidden fixed top-0 right-0 w-full h-screen bg-gray-900/95 backdrop-blur-xl flex flex-col justify-center items-center transition-transform duration-300 ease-in-out`}
      >
        <ul className="space-y-8">
          {links.map(({ id, link }) => (
            <li key={id} className="text-center">
              <Link onClick={handleClick} to={link} smooth duration={500}>
                <div className="relative group">
                  <span className="text-4xl capitalize font-medium text-gray-300 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-secondary group-hover:bg-clip-text transition-all duration-300">
                    {link}
                  </span>
                </div>
              </Link>
            </li>
          ))}
          <li className="text-center mt-8">
            <Link onClick={handleClick} to="contact" smooth duration={500}>
              <button className="px-12 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-medium text-2xl hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300">
                Hire Me
              </button>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar