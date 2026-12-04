import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa'

const StarRating = ({ value, size = 14 }) => (
  <span className="star-rating" aria-label={`${value.toFixed(1)} su 5`}>
    {[1, 2, 3, 4, 5].map((n) => {
      if (value >= n) return <FaStar key={n} size={size} />
      if (value >= n - 0.5) return <FaStarHalfAlt key={n} size={size} />
      return <FaRegStar key={n} size={size} />
    })}
  </span>
)

export default StarRating