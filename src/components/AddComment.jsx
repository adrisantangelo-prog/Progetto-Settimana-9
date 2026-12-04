import { Component } from 'react'
import { Form, Button, Alert } from 'react-bootstrap'
import { COMMENTS_URL, authHeaders } from '../config'
import StarInput from './StarInput'

class AddComment extends Component {
  state = {
    comment: '',
    rate: 0,
    isSending: false,
    success: false,
    errorMessage: '',
  }

  handleSubmit = async (e) => {
    e.preventDefault()

    if (this.state.rate === 0) {
      this.setState({ errorMessage: 'Scegli una valutazione da 1 a 5 stelle' })
      return
    }

    this.setState({ isSending: true, success: false, errorMessage: '' })

    try {
      const response = await fetch(COMMENTS_URL, {
        method: 'POST',
        headers: {
          ...authHeaders(),
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          comment: this.state.comment.trim(),
          rate: this.state.rate,
          elementId: this.props.asin,
        }),
      })

      if (response.status === 401) {
        throw new Error('Token non valido o scaduto: controlla il file .env')
      }
      if (!response.ok) {
        throw new Error("Errore durante l'invio della recensione")
      }

      this.setState({ comment: '', rate: 0, success: true })
      setTimeout(() => this.setState({ success: false }), 3000)
      this.props.onCommentAdded()
    } catch (error) {
      this.setState({ errorMessage: error.message })
    } finally {
      this.setState({ isSending: false })
    }
  }

  render() {
    const { comment, rate, isSending, success, errorMessage } = this.state

    return (
      <Form onSubmit={this.handleSubmit}>
        <h6 className="mb-1">Lascia una recensione</h6>

        <StarInput
          value={rate}
          onChange={(newRate) => this.setState({ rate: newRate, errorMessage: '' })}
        />

        <Form.Control
          as="textarea"
          rows={2}
          className="mt-2"
          placeholder="Cosa ne pensi di questo film?"
          value={comment}
          onChange={(e) => this.setState({ comment: e.target.value })}
        />

        <div className="d-flex justify-content-end mt-2">
          <Button type="submit" variant="danger" disabled={isSending || !comment.trim()}>
            {isSending ? 'Invio...' : 'Pubblica'}
          </Button>
        </div>

        {success && (
          <Alert variant="success" className="mt-2 mb-0">Recensione pubblicata!</Alert>
        )}
        {errorMessage && (
          <Alert variant="danger" className="mt-2 mb-0">{errorMessage}</Alert>
        )}
      </Form>
    )
  }
}

export default AddComment