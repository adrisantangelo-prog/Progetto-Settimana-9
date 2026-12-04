import { Component } from 'react'
import { Button, Badge, Spinner } from 'react-bootstrap'
import { FaTrashAlt } from 'react-icons/fa'
import StarRating from './StarRating'
import { timeAgo, fullDate } from '../utils/timeAgo'

const MY_EMAIL = import.meta.env.VITE_USER_EMAIL

const colorFromEmail = (email) => {
  const sum = [...email].reduce((total, char) => total + char.charCodeAt(0), 0)
  return `hsl(${sum % 360}, 55%, 40%)`
}

class SingleComment extends Component {
  state = {
    confirming: false,
    deleting: false,
  }

  handleConfirmDelete = async () => {
    this.setState({ deleting: true })
    const deleted = await this.props.onDelete(this.props.comment._id)
    if (!deleted) {
      this.setState({ deleting: false, confirming: false })
    }
  }

  render() {
    const { comment } = this.props
    const { confirming, deleting } = this.state

    const author = comment.author || 'Anonimo'
    const isMine = MY_EMAIL && author.toLowerCase() === MY_EMAIL.toLowerCase()
    const canDelete = !MY_EMAIL || isMine

    return (
      <div className={`comment-item ${isMine ? 'comment-mine' : ''}`}>
        <div className="comment-avatar" style={{ backgroundColor: colorFromEmail(author) }}>
          {author[0].toUpperCase()}
        </div>

        <div className="flex-grow-1" style={{ minWidth: 0 }}>
          <div className="d-flex align-items-center flex-wrap gap-2">
            <span className="fw-semibold small text-break">{author}</span>
            {isMine && <Badge bg="danger">Tu</Badge>}
          </div>

          <div className="d-flex align-items-center gap-2">
            <StarRating value={Number(comment.rate)} />
            <span className="text-secondary small" title={fullDate(comment.createdAt)}>
              {timeAgo(comment.createdAt)}
            </span>
          </div>

          <p className="mb-0 mt-2">{comment.comment}</p>

          {confirming && (
            <div className="delete-confirm">
              <span className="small me-auto">Eliminare questa recensione?</span>
              <Button
                size="sm"
                variant="outline-light"
                disabled={deleting}
                onClick={() => this.setState({ confirming: false })}
              >
                Annulla
              </Button>
              <Button
                size="sm"
                variant="danger"
                disabled={deleting}
                onClick={this.handleConfirmDelete}
              >
                {deleting ? (
                  <Spinner animation="border" size="sm" />
                ) : (
                  <>
                    <FaTrashAlt className="me-1" /> Elimina
                  </>
                )}
              </Button>
            </div>
          )}
        </div>

        {canDelete && !confirming && (
          <button
            type="button"
            className="delete-btn"
            title="Elimina recensione"
            aria-label="Elimina recensione"
            onClick={() => this.setState({ confirming: true })}
          >
            <FaTrashAlt />
          </button>
        )}
      </div>
    )
  }
}

export default SingleComment