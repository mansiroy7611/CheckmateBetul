import React from 'react'
import { Link } from 'react-router-dom'
import { Crown, Mail, Instagram, Music, ExternalLink, Heart } from 'lucide-react'
import { King, Queen, Rook, Bishop, Knight, Pawn } from './ChessPieces'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    'Program': [
      { name: 'About Us', href: '/about' },
      { name: 'Services', href: '/services' },
      { name: 'Gallery', href: '/gallery' },
    ],
    'Resources': [
      { name: 'Blog', href: '/blog' },
      { name: 'Contact', href: '/contact' },
      { name: 'Join Us', href: 'https://docs.google.com/forms/d/e/1FAIpQLSchvOxnVVmVOuLP1nTyniS_EomVSSFKKgGWbiewkhfJ5sDnbQ/viewform', external: true },
    ],
    'Partners': [
      { name: 'ChessKid', href: 'https://www.chesskid.com/learn/articles/checkmate-betul', external: true },
      { name: 'FIDE', href: 'https://www.fide.com', external: true },
      { name: 'Gift of Chess', href: 'https://www.giftofchess.org', external: true },
    ]
  }

  return (

    <footer className="bg-dark-plum text-dark-cream relative overflow-hidden">
      
      <div className="absolute inset-0 bg-chessboard opacity-20"></div>

      <div className="container-custom section-padding relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center space-x-3 mb-6 group">
              <Crown className="h-8 w-8 text-dark-cream group-hover:text-accent-500 transition-colors duration-300" />
              <span className="text-xl font-bold text-dark-cream group-hover:text-accent-500 transition-colors duration-300">
                Checkmate Betul
              </span>
            </Link>
            <p className="text-dark-cream mb-6 max-w-sm leading-relaxed">
              Empowering rural girls through chess education. Building strategic thinkers and confident leaders for tomorrow.
            </p>

            {/* Chess Pieces Row */}
            <div className="flex items-center space-x-3 mb-6">
              <Pawn className="h-5 w-5 text-accent-500 chess-bounce" />
              <Rook className="h-5 w-5 text-accent-500 chess-rotate" />
              <Knight className="h-5 w-5 text-accent-500 chess-move" />
              <Bishop className="h-5 w-5 text-accent-500 chess-bounce" />
              <Queen className="h-5 w-5 text-accent-500 chess-glow" />
            </div>

            <div className="flex items-center space-x-4">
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

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-base font-semibold mb-4 text-accent-500">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-dark-cream hover:text-accent-500 transition-colors flex items-center space-x-2 group"
                      >
                        <span>{link.name}</span>
                        <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                      </a>
                    ) : (
                      <Link
                        to={link.href}
                        className="text-dark-cream hover:text-accent-500 transition-colors flex items-center space-x-2 group"
                      >
                        <span>{link.name}</span>
                        <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>



        {/* Bottom Section */}
        <div className="border-t border-dark-cream/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-dark-cream text-sm">
            © {currentYear} Checkmate Betul. All rights reserved.
          </p>
          <p className="text-dark-cream text-sm flex items-center space-x-2 mt-4 md:mt-0">
            <span>Made with</span>
            <Heart className="h-4 w-4 text-accent-500" />
            <span>for the chess community</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
