import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { FaCheckCircle } from 'react-icons/fa'
import { motion } from 'framer-motion'

const WhyChooseUs = () => {
  const { t } = useTranslation()

  const points = [
    t('whyChooseUs.points.expertCoaches'),
    t('whyChooseUs.points.trainSmarter'),
    t('whyChooseUs.points.flexibleTraining'),
    t('whyChooseUs.points.unlimitedAccess'),
  ]

  return (
    <section className="py-20 bg-dark-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="relative w-full h-96 rounded-2xl overflow-hidden"
            >
              <motion.img
                src="/img/delaney-van-udE7Kh7QHbM-unsplash.jpg"
                alt="Fitness workout"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              />
              {/* Overlay Image */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="absolute bottom-4 right-4 w-32 h-32 rounded-lg overflow-hidden border-4 border-primary-500 shadow-lg"
              >
                <img
                  src="/img/anastase-maragos-4dlhin0ghOk-unsplash.jpg"
                  alt="Fitness exercise"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              {t('whyChooseUs.title')}
            </h2>
            <ul className="space-y-4">
              {points.map((point, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start space-x-3 rtl:space-x-reverse"
                >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <FaCheckCircle className="text-primary-500 w-6 h-6 flex-shrink-0 mt-1" />
                  </motion.div>
                  <span className="text-gray-300 text-lg">{point}</span>
                </motion.li>
              ))}
            </ul>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to="/about"
                className="inline-block px-8 py-4 bg-primary-700 hover:bg-primary-600 text-white rounded-lg font-semibold transition-colors"
              >
                {t('whyChooseUs.learnMore')}
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs

