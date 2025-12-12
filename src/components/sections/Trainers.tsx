import { useTranslation } from 'react-i18next'

const Trainers = () => {
  const { t } = useTranslation()

  const trainers = [
    {
      id: 1,
      name: 'Trainer 1',
      image: '/img/john-fornander-TAZoUmDqzXk-unsplash.jpg',
    },
    {
      id: 2,
      name: 'Trainer 2',
      image: '/img/anastase-maragos-HyvE5SiKMUs-unsplash.jpg',
    },
    {
      id: 3,
      name: 'Trainer 3',
      image: '/img/aparna-johri-BMEkgJOZzZY-unsplash.jpg',
    },
    {
      id: 4,
      name: 'Trainer 4',
      image: '/img/jason-grant-m4Jqyv5VwqY-unsplash.jpg',
    },
  ]

  return (
    <section id="trainers" className="py-20 bg-dark-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl lg:text-4xl font-bold text-white text-center mb-12">
          {t('trainers.title')}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((trainer) => (
            <div
              key={trainer.id}
              className="bg-dark-800 rounded-xl overflow-hidden border border-dark-700 hover:border-primary-600 transition-colors"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-white font-semibold text-lg mb-2">
                  {trainer.name}
                </h3>
                <p className="text-gray-400 text-sm">
                  Expert fitness coach with years of experience
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Trainers

