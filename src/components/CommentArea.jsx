import { Component } from 'react'
import { COMMENTS_URL, authHeaders } from '../config'
import AddComment from './AddComment'
import CommentList from './CommentList'
import RatingSummary from './RatingSummary'
import Loading from './Loading'
import ErrorAlert from './ErrorAlert'

class CommentArea extends Component {
  state = {
    comments: [],
    isLoading: true,
    errorMessage: '',
  }

  componentDidMount() {
    this.fetchComments()
  }

  fetchComments = async () => {
    try {
      const response = await fetch(COMMENTS_URL + this.props.asin, {
        headers: authHeaders(),
      })

      if (response.status === 401) {
        throw new Error('Token non valido o scaduto: controlla il file .env')
      }
      if (!response.ok) {
        throw new Error('Impossibile caricare le recensioni')
      }

      const data = await response.json()
      data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      this.setState({ comments: data, isLoading: false, errorMessage: '' })
    } catch (error) {
      this.setState({ errorMessage: error.message, isLoading: false })
    }
  }

  handleDelete = async (commentId) => {
    try {
      const response = await fetch(COMMENTS_URL + commentId, {
        method: 'DELETE',
        headers: authHeaders(),
      })

      if (response.status === 401) {
        throw new Error('Puoi eliminare solo le tue recensioni')
      }
      if (!response.ok) {
        throw new Error('Non è stato possibile eliminare la recensione')
      }

      await this.fetchComments()
      return true
    } catch (error) {
      this.setState({ errorMessage: error.message })
      return false
    }
  }

  render() {
    const { comments, isLoading, errorMessage } = this.state

    return (
      <div>
        {!isLoading && comments.length > 0 && <RatingSummary comments={comments} />}

        {errorMessage && <ErrorAlert message={errorMessage} />}

        {isLoading ? (
          <Loading />
        ) : (
          <CommentList comments={comments} onDelete={this.handleDelete} />
        )}

        <hr className="border-secondary my-3" />

        <AddComment asin={this.props.asin} onCommentAdded={this.fetchComments} />
      </div>
    )
  }
}

export default CommentArea