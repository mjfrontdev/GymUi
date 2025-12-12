import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { FaCheck } from 'react-icons/fa'

const Pricing = () => {
  const { t } = useTranslation()

  const plans = [
    {
      name: t('pricing.basic.name'),
      price: t('pricing.basic.price'),
      features: [
        t('pricing.basic.features.feature1'),
        t('pricing.basic.features.feature2'),
        t('pricing.basic.features.feature3'),
      ],
      highlighted: false,
    },
    {
      name: t('pricing.standard.name'),
      price: t('pricing.standard.price'),
      features: [
        t('pricing.standard.features.feature1'),
        t('pricing.standard.features.feature2'),
        t('pricing.standard.features.feature3'),
        t('pricing.standard.features.feature4'),
      ],
      highlighted: true,
    },
    {
      name: t('pricing.premium.name'),
      price: t('pricing.premium.price'),
      features: [
        t('pricing.premium.features.feature1'),
        t('pricing.premium.features.feature2'),
        t('pricing.premium.features.feature3'),
        t('pricing.premium.features.feature4'),
        t('pricing.premium.features.feature5'),
      ],
      highlighted: false,
    },
  ]

  return (
    <div id="pricing" className="py-20 bg-dark-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            {t('pricing.title')}
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-2xl p-8 border transition-all hover:scale-105 ${
                plan.highlighted
                  ? 'bg-primary-700 border-primary-600 scale-105'
                  : 'bg-dark-800 border-dark-700 hover:border-primary-600'
              }`}
            >
              <div className="text-center mb-8">
                <h3
                  className={`text-2xl font-bold mb-2 ${
                    plan.highlighted ? 'text-white' : 'text-white'
                  }`}
                >
                  {plan.name}
                </h3>
                <div
                  className={`text-4xl font-bold mb-4 ${
                    plan.highlighted ? 'text-white' : 'text-primary-500'
                  }`}
                >
                  {plan.price}
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-start space-x-3 rtl:space-x-reverse"
                  >
                    <FaCheck
                      className={`w-5 h-5 flex-shrink-0 mt-1 ${
                        plan.highlighted ? 'text-white' : 'text-primary-500'
                      }`}
                    />
                    <span
                      className={
                        plan.highlighted ? 'text-gray-200' : 'text-gray-300'
                      }
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                to="#"
                className={`block w-full text-center py-3 rounded-lg font-semibold transition-colors ${
                  plan.highlighted
                    ? 'bg-white text-primary-700 hover:bg-gray-100'
                    : 'bg-primary-700 text-white hover:bg-primary-600'
                }`}
              >
                {t('pricing.getStarted')}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Pricing

