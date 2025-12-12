import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { FaCalendar, FaUser, FaArrowLeft, FaShareAlt } from 'react-icons/fa'

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>()
  const { t } = useTranslation()

  const posts: Record<string, any> = {
    'woman-bodybuilder-training-with-dumbbells': {
      image: '/img/vd-photography-sUVS46T2WoY-unsplash.jpg',
      title: t('blog.post1'),
      date: '2024-01-15',
      author: 'Sarah Johnson',
      category: 'Strength Training',
      content: t('blog.post1Content'),
    },
    'bodybuilder-training-with-dumbbells': {
      image: '/img/aparna-johri-kFd5mOAZIW4-unsplash.jpg',
      title: t('blog.post2'),
      date: '2024-01-10',
      author: 'Mike Chen',
      category: 'Bodybuilding',
      content: t('blog.post2Content'),
    },
    'basic-yoga': {
      image: '/img/aaron-brogden-miCR9VIQ5PE-unsplash.jpg',
      title: t('blog.post3'),
      date: '2024-01-05',
      author: 'Emma Wilson',
      category: 'Yoga',
      content: t('blog.post3Content'),
    },
    'cardio-exercise': {
      image: '/img/andrew-valdivia-n9FBBkqYRRw-unsplash.jpg',
      title: t('blog.post4'),
      date: '2024-01-01',
      author: 'David Martinez',
      category: 'Cardio',
      content: t('blog.post4Content'),
    },
  }

  const post = posts[slug || '']

  if (!post) {
    return (
      <div className="min-h-screen py-20 bg-dark-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Post Not Found</h1>
          <Link to="/blog" className="text-primary-500 hover:text-primary-400">
            Back to Blog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-20 bg-dark-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            to="/blog"
            className="inline-flex items-center text-primary-500 hover:text-primary-400 transition-colors"
          >
            <FaArrowLeft className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2" />
            {t('blog.backToBlog')}
          </Link>
        </motion.div>

        {/* Header Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8 rounded-2xl overflow-hidden"
        >
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-96 object-cover"
          />
        </motion.div>

        {/* Post Content */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-dark-800 rounded-xl p-8 border border-dark-700"
        >
          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-400">
            <span className="flex items-center gap-2">
              <FaCalendar className="w-4 h-4" />
              {new Date(post.date).toLocaleDateString()}
            </span>
            <span className="flex items-center gap-2">
              <FaUser className="w-4 h-4" />
              {post.author}
            </span>
            <span className="px-3 py-1 bg-primary-700/20 text-primary-400 rounded-full">
              {post.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            {post.title}
          </h1>

          {/* Content */}
          <div className="prose prose-invert max-w-none">
            <div className="text-gray-300 leading-relaxed space-y-4 whitespace-pre-line">
              {post.content}
            </div>
          </div>

          {/* Share Button */}
          <div className="mt-8 pt-8 border-t border-dark-700">
            <button className="inline-flex items-center px-4 py-2 bg-primary-700 hover:bg-primary-600 text-white rounded-lg transition-colors">
              <FaShareAlt className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2" />
              {t('blog.share')}
            </button>
          </div>
        </motion.article>
      </div>
    </div>
  )
}

export default BlogPost

