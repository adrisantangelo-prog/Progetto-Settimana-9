import { ProgressBar } from 'react-bootstrap'
import StarRating from './StarRating'

const RatingSummary = ({ comments }) => {
  const total = comments.length
  const average = comments.reduce((sum, c) => sum + Number(c.rate), 0) / total

  return (
    <div className="rating-summary">
      <div className="text-center">
        <div className="rating-average">{average.toFixed(1)}</div>
        <StarRating value={average} size={16} />
        <div className="text-secondary small mt-1">
          {total} {total === 1 ? 'recensione' : 'recensioni'}
        </div>
      </div>

      <div className="flex-grow-1">
        {[5, 4, 3, 2, 1].map((n) => {
          const count = comments.filter((c) => Number(c.rate) === n).length
          const percent = (count / total) * 100

          return (
            <div key={n} className="d-flex align-items-center gap-2 small mb-1">
              <span className="text-secondary" style={{ width: 28 }}>{n} ★</span>
              <ProgressBar now={percent} className="rating-bar flex-grow-1" />
              <span className="text-secondary text-end" style={{ width: 20 }}>{count}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default RatingSummary