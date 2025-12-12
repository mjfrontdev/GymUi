import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

const Hero = () => {
  const { t } = useTranslation()

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-right rtl:text-right space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              {t('hero.title')}
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto lg:mx-0">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start rtl:justify-start">
              <Link
                to="/pricing"
                className="px-8 py-4 bg-primary-700 hover:bg-primary-600 text-white rounded-lg font-semibold text-lg transition-colors inline-block text-center"
              >
                {t('hero.getStarted')}
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative flex justify-center lg:justify-end rtl:justify-start">
            <div className="relative w-80 h-80 lg:w-96 lg:h-96">
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-primary-600">
                <img
                  src="/img/sergio-kian-3xk8MlKG1Yo-unsplash.jpg"
                  alt="Fitness trainer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

