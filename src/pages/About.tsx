import { useTranslation } from 'react-i18next'
import WhyChooseUs from '../components/sections/WhyChooseUs'
import Trainers from '../components/sections/Trainers'

const About = () => {
  const { t } = useTranslation()

  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            {t('about.title')}
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed">
            {t('about.content')}
          </p>
        </div>
      </div>
      <WhyChooseUs />
      <Trainers />
    </div>
  )
}

export default About

