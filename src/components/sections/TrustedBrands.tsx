const TrustedBrands = () => {
  const brands = [
    'Luminou',
    'Hitech',
    'Proline',
    'Homey',
    'ProNature',
    'Scale',
    'PinPoint',
    'Hues',
  ]

  return (
    <section className="py-12 bg-dark-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {brands.map((brand, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg text-center border transition-colors ${
                index % 3 === 0
                  ? 'bg-primary-700 border-primary-600 text-white'
                  : 'bg-dark-800 border-dark-700 text-gray-300 hover:border-primary-600'
              }`}
            >
              <span className="text-sm font-medium">{brand}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TrustedBrands

