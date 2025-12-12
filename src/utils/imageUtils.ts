// Utility functions for handling images
// Using Unsplash as a placeholder service for fitness images

export const getFitnessImage = (category: string, width: number = 800, height: number = 600): string => {
  const categories: Record<string, string> = {
    trainer: 'fitness-trainer',
    gym: 'gym-workout',
    yoga: 'yoga-pose',
    cardio: 'cardio-exercise',
    strength: 'strength-training',
    dumbbell: 'dumbbell-workout',
    bodybuilder: 'bodybuilder',
  }

  const searchTerm = categories[category] || 'fitness'
  return `https://source.unsplash.com/${width}x${height}/?${searchTerm}`
}

export const getPlaceholderImage = (width: number = 800, height: number = 600): string => {
  return `https://via.placeholder.com/${width}x${height}/7c3aed/ffffff?text=Fitness`
}

