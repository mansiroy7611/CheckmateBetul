import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Mail, Instagram, Music } from 'lucide-react'
import CheckmateLogo from '../assets/Checkmate Logo.jpg'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Team', href: '/team' },
    { name: 'School Partnerships', href: '/partnerships' },
    { name: 'Programs', href: '/services' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <header className="bg-[#211832] px-12 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-accent-500/20">
              <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <img 
                src={CheckmateLogo} 
                alt="Checkmate Betul Logo" 
                className="h-28 w-64 rounded-lg object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`font-medium transition-colors duration-200 ${
                  isActive(item.href)
                    ? 'text-accent-500 border-b-2 border-accent-500'
                    : 'text-dark-cream hover:text-accent-500'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Social Links */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="mailto:checkmatebetul@gmail.com"
              className="text-dark-cream hover:text-accent-500 transition-colors p-2 rounded-lg hover:bg-accent-500/10"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
            <a
              href="https://instagram.com/checkmatebetul"
              target="_blank"
              rel="noopener noreferrer"
              className="text-dark-cream hover:text-accent-500 transition-colors p-2 rounded-lg hover:bg-accent-500/10"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="https://open.spotify.com/show/checkmatebetul"
              target="_blank"
              rel="noopener noreferrer"
              className="text-dark-cream hover:text-accent-500 transition-colors p-2 rounded-lg hover:bg-accent-500/10"
              aria-label="Spotify"
            >
              <Music className="h-5 w-5" />
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-dark-cream hover:text-accent-500 hover:bg-accent-500/10 transition-colors duration-200"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-accent-500/20 py-4 bg-dark-plum/95 backdrop-blur-md">
            <div className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`font-medium transition-colors duration-200 py-2 px-4 rounded-lg hover:bg-accent-500/10 ${
                    isActive(item.href)
                      ? 'text-accent-500 bg-accent-500/10'
                      : 'text-dark-cream hover:text-accent-500'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex items-center space-x-4 pt-4 border-t border-accent-500/20">
                <a
                  href="mailto:checkmatebetul@gmail.com"
                  className="text-dark-cream hover:text-accent-500 transition-colors p-2 rounded-lg hover:bg-accent-500/10"
                  aria-label="Email"
                >
                  <Mail className="h-5 w-5" />
                </a>
                <a
                  href="https://instagram.com/checkmatebetul"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-dark-cream hover:text-accent-500 transition-colors p-2 rounded-lg hover:bg-accent-500/10"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="https://open.spotify.com/show/checkmatebetul"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-dark-cream hover:text-accent-500 transition-colors p-2 rounded-lg hover:bg-accent-500/10"
                  aria-label="Spotify"
                >
                  <Music className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        )}
      
    </header>
  )
}

export default Header
