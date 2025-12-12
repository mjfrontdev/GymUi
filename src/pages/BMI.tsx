import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { FaCalculator, FaWeight, FaRulerVertical } from 'react-icons/fa'

const BMI = () => {
  const { t } = useTranslation()
  const [height, setHeight] = useState<string>('')
  const [weight, setWeight] = useState<string>('')
  const [bmi, setBmi] = useState<number | null>(null)
  const [category, setCategory] = useState<string>('')

  const calculateBMI = () => {
    const heightInMeters = parseFloat(height) / 100
    const weightInKg = parseFloat(weight)

    if (heightInMeters > 0 && weightInKg > 0) {
      const bmiValue = weightInKg / (heightInMeters * heightInMeters)
      setBmi(parseFloat(bmiValue.toFixed(1)))

      // Determine category
      if (bmiValue < 18.5) {
        setCategory(t('bmi.categories.underweight'))
      } else if (bmiValue < 25) {
        setCategory(t('bmi.categories.normal'))
      } else if (bmiValue < 30) {
        setCategory(t('bmi.categories.overweight'))
      } else {
        setCategory(t('bmi.categories.obese'))
      }
    }
  }

  const getCategoryColor = () => {
    if (!category) return 'text-gray-400'
    if (category === t('bmi.categories.underweight')) return 'text-blue-400'
    if (category === t('bmi.categories.normal')) return 'text-green-400'
    if (category === t('bmi.categories.overweight')) return 'text-yellow-400'
    return 'text-red-400'
  }

  const reset = () => {
    setHeight('')
    setWeight('')
    setBmi(null)
    setCategory('')
  }

  return (
    <div className="min-h-screen py-20 bg-dark-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="text-center lg:text-right rtl:text-right space-y-6">
            <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
              {t('bmi.title')}
            </h1>
            <p className="text-lg text-gray-300">
              {t('bmi.description')}
            </p>
          </div>
          <div className="relative h-96 rounded-2xl overflow-hidden">
            <img
              src="/img/sergio-kian-b2nLd7S7UFw-unsplash.jpg"
              alt="BMI Calculator"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Calculator Section */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-dark-800 rounded-2xl p-8 border border-dark-700">
            <div className="flex items-center justify-center mb-8">
              <FaCalculator className="text-primary-500 w-8 h-8 mr-3 rtl:mr-0 rtl:ml-3" />
              <h2 className="text-2xl font-bold text-white">
                {t('bmi.calculator')}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Height Input */}
              <div className="space-y-2">
                <label className="flex items-center text-gray-300 mb-2">
                  <FaRulerVertical className="w-5 h-5 mr-2 rtl:mr-0 rtl:ml-2 text-primary-500" />
                  {t('bmi.height')} (cm)
                </label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="170"
                  className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>

              {/* Weight Input */}
              <div className="space-y-2">
                <label className="flex items-center text-gray-300 mb-2">
                  <FaWeight className="w-5 h-5 mr-2 rtl:mr-0 rtl:ml-2 text-primary-500" />
                  {t('bmi.weight')} (kg)
                </label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="70"
                  className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={calculateBMI}
                className="flex-1 px-6 py-3 bg-primary-700 hover:bg-primary-600 text-white rounded-lg font-semibold transition-colors"
              >
                {t('bmi.calculate')}
              </button>
              <button
                onClick={reset}
                className="flex-1 px-6 py-3 bg-dark-700 hover:bg-dark-600 text-white rounded-lg font-semibold transition-colors border border-dark-600"
              >
                {t('bmi.reset')}
              </button>
            </div>

            {/* Result */}
            {bmi !== null && (
              <div className="bg-dark-700 rounded-xl p-6 border border-dark-600">
                <div className="text-center space-y-4">
                  <div className="text-5xl font-bold text-primary-500">
                    {bmi}
                  </div>
                  <div className={`text-2xl font-semibold ${getCategoryColor()}`}>
                    {category}
                  </div>
                  <p className="text-gray-400 text-sm">
                    {t('bmi.resultDescription')}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* BMI Categories Info */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-dark-800 rounded-xl p-6 border border-dark-700">
              <div className="text-blue-400 text-2xl font-bold mb-2">
                &lt; 18.5
              </div>
              <div className="text-white font-semibold mb-2">
                {t('bmi.categories.underweight')}
              </div>
              <p className="text-gray-400 text-sm">
                {t('bmi.categories.underweightDesc')}
              </p>
            </div>
            <div className="bg-dark-800 rounded-xl p-6 border border-dark-700">
              <div className="text-green-400 text-2xl font-bold mb-2">
                18.5 - 24.9
              </div>
              <div className="text-white font-semibold mb-2">
                {t('bmi.categories.normal')}
              </div>
              <p className="text-gray-400 text-sm">
                {t('bmi.categories.normalDesc')}
              </p>
            </div>
            <div className="bg-dark-800 rounded-xl p-6 border border-dark-700">
              <div className="text-yellow-400 text-2xl font-bold mb-2">
                25 - 29.9
              </div>
              <div className="text-white font-semibold mb-2">
                {t('bmi.categories.overweight')}
              </div>
              <p className="text-gray-400 text-sm">
                {t('bmi.categories.overweightDesc')}
              </p>
            </div>
            <div className="bg-dark-800 rounded-xl p-6 border border-dark-700">
              <div className="text-red-400 text-2xl font-bold mb-2">
                ≥ 30
              </div>
              <div className="text-white font-semibold mb-2">
                {t('bmi.categories.obese')}
              </div>
              <p className="text-gray-400 text-sm">
                {t('bmi.categories.obeseDesc')}
              </p>
            </div>
          </div>

          {/* Additional Images Section */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative h-64 rounded-xl overflow-hidden">
              <img
                src="/img/vitaly-gariev-pUtJYPIBBrk-unsplash.jpg"
                alt="Fitness"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative h-64 rounded-xl overflow-hidden">
              <img
                src="/img/roberto-shumski-o_EjUZo8AKk-unsplash.jpg"
                alt="Fitness"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative h-64 rounded-xl overflow-hidden">
              <img
                src="/img/ambitious-studio-rick-barrett-03b61PY89hs-unsplash.jpg"
                alt="Fitness"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BMI

