import { useTranslation } from 'react-i18next'
import Programs from '../components/sections/Programs'
import WhyChooseUs from '../components/sections/WhyChooseUs'

const Service = () => {
  const { t } = useTranslation()

  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            {t('service.title')}
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed">
            {t('service.content')}
          </p>
        </div>
      </div>
      <Programs />
      <WhyChooseUs />
    </div>
  )
}

export default Service

