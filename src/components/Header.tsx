import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { GiDiamondHard } from 'react-icons/gi'
import { HiMenu, HiX } from 'react-icons/hi'

const Header = () => {
  const { t, i18n } = useTranslation()
  const location = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'fa' : 'en'
    i18n.changeLanguage(newLang)
  }

  const isActive = (path: string) => location.pathname === path

  const navLinks = [
    { path: '/', key: 'home' },
    { path: '/about', key: 'about' },
    { path: '/classes', key: 'classes' },
    { path: '/pricing', key: 'pricing' },
    { path: '/service', key: 'service' },
    { path: '/bmi', key: 'bmi' },
    { path: '/blog', key: 'blog' },
  ]

  return (
    <header className="bg-dark-900 border-b border-dark-700 sticky top-0 z-50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 rtl:space-x-reverse">
            <GiDiamondHard className="text-primary-600 w-6 h-6" />
            <span className="text-2xl font-bold text-white">Body</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? 'text-primary-500'
                    : 'text-gray-300 hover:text-primary-500'
                }`}
              >
                {t(`nav.${link.key}`)}
              </Link>
            ))}
            <button
              onClick={toggleLanguage}
              className="px-4 py-2 bg-primary-700 hover:bg-primary-600 text-white rounded-lg text-sm font-medium transition-colors"
            >
              {i18n.language === 'en' ? 'فا' : 'EN'}
            </button>
            <Link
              to="/pricing"
              className="px-6 py-2 bg-primary-700 hover:bg-primary-600 text-white rounded-lg text-sm font-medium transition-colors"
            >
              {t('nav.joinNow')}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <HiX className="w-6 h-6" />
            ) : (
              <HiMenu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block text-base font-medium transition-colors ${
                  isActive(link.path)
                    ? 'text-primary-500'
                    : 'text-gray-300 hover:text-primary-500'
                }`}
              >
                {t(`nav.${link.key}`)}
              </Link>
            ))}
            <div className="flex items-center space-x-4 rtl:space-x-reverse pt-4 border-t border-dark-700">
              <button
                onClick={toggleLanguage}
                className="flex-1 px-4 py-2 bg-primary-700 hover:bg-primary-600 text-white rounded-lg text-sm font-medium transition-colors"
              >
                {i18n.language === 'en' ? 'فا' : 'EN'}
              </button>
              <Link
                to="/pricing"
                onClick={() => setIsMenuOpen(false)}
                className="flex-1 px-4 py-2 bg-primary-700 hover:bg-primary-600 text-white rounded-lg text-sm font-medium transition-colors text-center"
              >
                {t('nav.joinNow')}
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header

