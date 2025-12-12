import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { GiDiamondHard } from 'react-icons/gi'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa'

const Footer = () => {
  const { t } = useTranslation()

  return (
    <footer className="bg-dark-800 border-t border-dark-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 rtl:space-x-reverse mb-4">
              <GiDiamondHard className="text-primary-600 w-6 h-6" />
              <span className="text-2xl font-bold text-white">Body</span>
            </Link>
            <p className="text-gray-400 text-sm mb-6">
              {t('footer.description')}
            </p>
            <div className="flex space-x-4 rtl:space-x-reverse">
              <input
                type="email"
                placeholder={t('footer.emailPlaceholder')}
                className="flex-1 px-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button className="px-6 py-2 bg-primary-700 hover:bg-primary-600 text-white rounded-lg font-medium transition-colors">
                {t('footer.subscribe')}
              </button>
            </div>
          </div>

          {/* Our Link */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t('footer.ourLink')}</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-primary-500 text-sm transition-colors">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link to="/classes" className="text-gray-400 hover:text-primary-500 text-sm transition-colors">
                  {t('nav.classes')}
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-gray-400 hover:text-primary-500 text-sm transition-colors">
                  {t('nav.pricing')}
                </Link>
              </li>
              <li>
                <Link to="/service" className="text-gray-400 hover:text-primary-500 text-sm transition-colors">
                  {t('nav.service')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Link */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t('footer.quickLink')}</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-primary-500 text-sm transition-colors">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <a href="#programs" className="text-gray-400 hover:text-primary-500 text-sm transition-colors">
                  {t('programs.title')}
                </a>
              </li>
              <li>
                <a href="#trainers" className="text-gray-400 hover:text-primary-500 text-sm transition-colors">
                  {t('trainers.title')}
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-gray-400 hover:text-primary-500 text-sm transition-colors">
                  {t('pricing.title')}
                </a>
              </li>
              <li>
                <Link to="/bmi" className="text-gray-400 hover:text-primary-500 text-sm transition-colors">
                  {t('nav.bmi')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-semibold mb-4">{t('footer.social')}</h3>
            <div className="flex space-x-4 rtl:space-x-reverse">
              <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors">
                <FaFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors">
                <FaTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors">
                <FaLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-dark-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Body Fitness. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

