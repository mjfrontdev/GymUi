import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { FaCalendar, FaUser, FaArrowRight } from 'react-icons/fa'

const Blog = () => {
  const { t } = useTranslation()

  const posts = [
    {
      id: 1,
      slug: 'woman-bodybuilder-training-with-dumbbells',
      image: '/img/vd-photography-sUVS46T2WoY-unsplash.jpg',
      title: t('blog.post1'),
      excerpt: t('blog.post1Excerpt'),
      date: '2024-01-15',
      author: 'Sarah Johnson',
      category: 'Strength Training',
    },
    {
      id: 2,
      slug: 'bodybuilder-training-with-dumbbells',
      image: '/img/aparna-johri-kFd5mOAZIW4-unsplash.jpg',
      title: t('blog.post2'),
      excerpt: t('blog.post2Excerpt'),
      date: '2024-01-10',
      author: 'Mike Chen',
      category: 'Bodybuilding',
    },
    {
      id: 3,
      slug: 'basic-yoga',
      image: '/img/aaron-brogden-miCR9VIQ5PE-unsplash.jpg',
      title: t('blog.post3'),
      excerpt: t('blog.post3Excerpt'),
      date: '2024-01-05',
      author: 'Emma Wilson',
      category: 'Yoga',
    },
    {
      id: 4,
      slug: 'cardio-exercise',
      image: '/img/andrew-valdivia-n9FBBkqYRRw-unsplash.jpg',
      title: t('blog.post4'),
      excerpt: t('blog.post4Excerpt'),
      date: '2024-01-01',
      author: 'David Martinez',
      category: 'Cardio',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <div className="min-h-screen py-20 bg-dark-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            {t('blog.title')}
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            {t('blog.subtitle')}
          </p>
        </motion.div>

        {/* Blog Posts Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8"
        >
          {posts.map((post) => (
            <motion.div
              key={post.id}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className="bg-dark-800 rounded-xl overflow-hidden border border-dark-700 hover:border-primary-600 transition-all duration-300"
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
                  <div className="flex items-center gap-4 mb-3 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <FaCalendar className="w-4 h-4" />
                      {new Date(post.date).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaUser className="w-4 h-4" />
                      {post.author}
                    </span>
                  </div>
                  <span className="inline-block px-3 py-1 bg-primary-700/20 text-primary-400 text-xs rounded-full mb-3">
                    {post.category}
                  </span>
                  <h2 className="text-xl font-bold text-white mb-3 hover:text-primary-500 transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-gray-400 mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center text-primary-500 font-medium">
                    {t('blog.readMore')}
                    <FaArrowRight className="w-4 h-4 ml-2 rtl:ml-0 rtl:mr-2" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default Blog

