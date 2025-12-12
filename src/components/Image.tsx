import { useState } from 'react'
import { getFitnessImage, getPlaceholderImage } from '../utils/imageUtils'

interface ImageProps {
  src?: string
  alt: string
  category?: string
  className?: string
  width?: number
  height?: number
  fallback?: boolean
}

const Image = ({ 
  src, 
  alt, 
  category = 'fitness', 
  className = '', 
  width = 800, 
  height = 600,
  fallback = true 
}: ImageProps) => {
  const [imgSrc, setImgSrc] = useState<string>(
    src || getFitnessImage(category, width, height)
  )
  const [error, setError] = useState(false)

  const handleError = () => {
    if (fallback && !error) {
      setError(true)
      setImgSrc(getPlaceholderImage(width, height))
    }
  }

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      onError={handleError}
      loading="lazy"
    />
  )
}

export default Image

