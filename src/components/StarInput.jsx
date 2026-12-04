import { Component } from 'react'
import { FaStar, FaRegStar } from 'react-icons/fa'

const LABELS = ['Seleziona un voto', 'Pessimo', 'Scarso', 'Nella media', 'Bello', 'Capolavoro']

class StarInput extends Component {
  state = {
    hover: 0,
  }

  render() {
    const { value, onChange } = this.props
    const shown = this.state.hover || value

    return (
      <div className="d-flex align-items-center gap-2">
        <div onMouseLeave={() => this.setState({ hover: 0 })}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              className={`star-btn ${n <= shown ? 'active' : ''}`}
              onMouseEnter={() => this.setState({ hover: n })}
              onClick={() => onChange(n)}
              aria-label={`${n} stelle: ${LABELS[n]}`}
            >
              {n <= shown ? <FaStar /> : <FaRegStar />}
            </button>
          ))}
        </div>
        <span className={`star-label ${shown ? 'text-warning' : 'text-secondary'}`}>
          {LABELS[shown]}
        </span>
      </div>
    )
  }
}

export default StarInput