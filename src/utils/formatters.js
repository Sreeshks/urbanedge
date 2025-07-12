export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR'
  }).format(price)
}

export const formatRating = (rating) => {
  return rating.toFixed(1)
}

export const formatReviews = (reviews) => {
  if (reviews >= 1000) {
    return `${(reviews / 1000).toFixed(1)}k`
  }
  return reviews.toString()
}

export const calculateDiscount = (originalPrice, currentPrice) => {
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
} 