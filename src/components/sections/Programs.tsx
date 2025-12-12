import { useTranslation } from 'react-i18next'
import { FaDumbbell, FaRunning, FaHeartbeat } from 'react-icons/fa'
import { IoMdFitness } from 'react-icons/io'
import { motion } from 'framer-motion'

const Programs = () => {
  const { t } = useTranslation()

  const programs = [
    {
      icon: FaDumbbell,
      title: t('programs.strengthTraining.title'),
      description: t('programs.strengthTraining.description'),
      highlighted: false,
    },
    {
      icon: IoMdFitness,
      title: t('programs.basicYoga.title'),
      description: t('programs.basicYoga.description'),
      highlighted: true,
    },
    {
      icon: FaHeartbeat,
      title: t('programs.healthFitness.title'),
      description: t('programs.healthFitness.description'),
      highlighted: false,
    },
    {
      icon: FaRunning,
      title: t('programs.cardioExercise.title'),
      description: t('programs.cardioExercise.description'),
      highlighted: false,
    },
  ]

  return (
    <section id="programs" className="py-20 bg-dark-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-primary-500 text-sm uppercase tracking-wider mb-2">
            {t('programs.title')}
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            {t('programs.subtitle')}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, index) => {
            const Icon = program.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className={`rounded-xl p-6 border transition-all ${
                  program.highlighted
                    ? 'bg-primary-700 border-primary-600'
                    : 'bg-dark-800 border-dark-700 hover:border-primary-600'
                }`}
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`w-16 h-16 rounded-lg flex items-center justify-center mb-4 ${
                    program.highlighted
                      ? 'bg-white/20'
                      : 'bg-primary-700/20'
                  }`}
                >
                  <Icon
                    className={`w-8 h-8 ${
                      program.highlighted ? 'text-white' : 'text-primary-500'
                    }`}
                  />
                </motion.div>
                <h3
                  className={`text-xl font-semibold mb-3 ${
                    program.highlighted ? 'text-white' : 'text-white'
                  }`}
                >
                  {program.title}
                </h3>
                <p
                  className={`text-sm mb-4 ${
                    program.highlighted ? 'text-gray-200' : 'text-gray-400'
                  }`}
                >
                  {program.description}
                </p>
                <a
                  href="#"
                  className={`text-sm font-medium transition-colors ${
                    program.highlighted
                      ? 'text-white hover:text-gray-200'
                      : 'text-primary-500 hover:text-primary-400'
                  }`}
                >
                  {t('programs.readMore')} →
                </a>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Programs

