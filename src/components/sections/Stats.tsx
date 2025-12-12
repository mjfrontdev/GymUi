import { useTranslation } from 'react-i18next'

const Stats = () => {
  const { t } = useTranslation()

  const stats = [
    { number: '150+', label: t('stats.expertCoaches') },
    { number: '1000+', label: t('stats.membersJoined') },
    { number: '100+', label: t('stats.fitnessPrograms') },
  ]

  return (
    <section className="py-16 bg-dark-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-dark-700 rounded-xl p-8 text-center border border-dark-600 hover:border-primary-600 transition-colors"
            >
              <div className="text-4xl lg:text-5xl font-bold text-primary-500 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-300 text-sm uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-gray-400 mt-8 text-sm">
          {t('hero.trustedBy')}
        </p>
      </div>
    </section>
  )
}

export default Stats

