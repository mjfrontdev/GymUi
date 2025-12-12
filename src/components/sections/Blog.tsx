import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

const Blog = () => {
  const { t } = useTranslation()

  const posts = [
    {
      slug: 'woman-bodybuilder-training-with-dumbbells',
      image: '/img/vd-photography-sUVS46T2WoY-unsplash.jpg',
      title: t('blog.post1'),
    },
    {
      slug: 'bodybuilder-training-with-dumbbells',
      image: '/img/aparna-johri-kFd5mOAZIW4-unsplash.jpg',
      title: t('blog.post2'),
    },
    {
      slug: 'basic-yoga',
      image: '/img/aaron-brogden-miCR9VIQ5PE-unsplash.jpg',
      title: t('blog.post3'),
    },
    {
      slug: 'cardio-exercise',
      image: '/img/andrew-valdivia-n9FBBkqYRRw-unsplash.jpg',
      title: t('blog.post4'),
    },
  ]

  return (
    <section className="py-20 bg-dark-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            {t('blog.title')}
          </h2>
          <Link
            to="/blog"
            className="inline-block text-primary-500 hover:text-primary-400 transition-colors"
          >
            {t('blog.viewAll')} →
          </Link>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-dark-700 rounded-xl overflow-hidden border border-dark-600 hover:border-primary-600 transition-all duration-300"
            >
              <Link to={`/blog/${post.slug}`}>
                <div className="aspect-video overflow-hidden">
                  <motion.img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-white font-semibold text-lg hover:text-primary-500 transition-colors">
                    {post.title}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Blog

