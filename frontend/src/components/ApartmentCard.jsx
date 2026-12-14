import { motion } from 'framer-motion'
import { Bath, BedDouble, Heart, MapPin, Scale, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useApp } from '../hooks/useApp.js'
import { formatPrice } from '../utils/format.js'
import { imageUrl } from '../data/apartments.js'

export function ApartmentCard({ apartment, index = 0 }) {
  const { wishlist, comparison, toggleWishlist, toggleComparison } = useApp()
  const isSaved = wishlist.includes(apartment.id)
  const isCompared = comparison.includes(apartment.id)

  return (
    <motion.article
      className="apartment-card"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.045, 0.22), duration: 0.35 }}
      layout
    >
      <div className="card-image-wrap">
        <Link to={`/apartments/${apartment.id}`} className="card-image-link" aria-label={`View ${apartment.name}`}>
          <img className="card-image" src={imageUrl(apartment.image, 780)} alt={apartment.name} loading="lazy" />
        </Link>
        {apartment.badge && <span className="image-badge">{apartment.badge}</span>}
        <button
          className={`save-button ${isSaved ? 'is-saved' : ''}`}
          onClick={() => toggleWishlist(apartment.id)}
          type="button"
          aria-label={isSaved ? 'Remove from saved homes' : 'Save this home'}
          aria-pressed={isSaved}
        >
          <Heart size={18} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
        <button
          className={`compare-button ${isCompared ? 'is-selected' : ''}`}
          onClick={() => toggleComparison(apartment.id)}
          type="button"
          aria-label={isCompared ? 'Remove from comparison' : 'Add to comparison'}
          aria-pressed={isCompared}
        >
          <Scale size={15} />
          {isCompared ? 'Added' : 'Compare'}
        </button>
      </div>
      <div className="card-content">
        <div className="card-title-row">
          <Link className="card-title" to={`/apartments/${apartment.id}`}>{apartment.name}</Link>
          <span className="card-rating"><Star size={14} fill="currentColor" /> {apartment.rating}</span>
        </div>
        <p className="card-location"><MapPin size={14} /> {apartment.area}, {apartment.city}</p>
        <div className="card-specs">
          <span><BedDouble size={15} /> {apartment.bedrooms} beds</span>
          <span><Bath size={15} /> {apartment.bathrooms} baths</span>
          <span>{apartment.size.toLocaleString()} sq ft</span>
        </div>
        <div className="card-price"><strong>{formatPrice(apartment.price.daily)}</strong><span> / night</span><em> · {formatPrice(apartment.price.monthly)} / month</em></div>
      </div>
    </motion.article>
  )
}
