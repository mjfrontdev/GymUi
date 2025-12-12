import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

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
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-dark-700 rounded-xl p-8 text-center border border-dark-600 hover:border-primary-600 transition-colors"
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                className="text-4xl lg:text-5xl font-bold text-primary-500 mb-2"
              >
                {stat.number}
              </motion.div>
              <div className="text-gray-300 text-sm uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-gray-400 mt-8 text-sm"
        >
          {t('hero.trustedBy')}
        </motion.p>
      </div>
    </section>
  )
}

export default Stats

