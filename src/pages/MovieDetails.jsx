import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Row, Col, Button, Badge } from 'react-bootstrap'
import { FaArrowLeft, FaStar } from 'react-icons/fa'
import { buildOmdbUrl } from '../config'
import Loading from '../components/Loading'
import ErrorAlert from '../components/ErrorAlert'
import CommentArea from '../components/CommentArea'

const MovieDetails = () => {
  const { movieId } = useParams()
  const navigate = useNavigate()

  const [movie, setMovie] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const fetchMovie = async () => {
      setIsLoading(true)
      setErrorMessage('')
      try {
        const response = await fetch(buildOmdbUrl({ i: movieId, plot: 'full' }))
        const data = await response.json()

        if (data.Response === 'False') {
          throw new Error(data.Error)
        }

        setMovie(data)
      } catch (error) {
        setErrorMessage(error.message)
      } finally {
        setIsLoading(false)
      }
    }

    fetchMovie()
  }, [movieId])

  return (
    <div className="my-4">
      <Button variant="outline-light" size="sm" className="mb-4" onClick={() => navigate(-1)}>
        <FaArrowLeft className="me-2" />
        Indietro
      </Button>

      {isLoading && <Loading />}
      {errorMessage && <ErrorAlert message={errorMessage} />}

      {movie && !isLoading && (
        <Row className="g-4">
          <Col md={4} lg={3}>
            <img src={movie.Poster} alt={movie.Title} className="details-poster" />
          </Col>

          <Col md={8} lg={9}>
            <h1>{movie.Title}</h1>
            <p className="text-secondary">
              {movie.Year} · {movie.Runtime} · {movie.Genre}
            </p>

            {movie.imdbRating !== 'N/A' && (
              <Badge bg="warning" text="dark" className="fs-6 mb-3">
                <FaStar className="me-1" /> {movie.imdbRating} / 10 IMDb
              </Badge>
            )}

            <p className="fs-5">{movie.Plot}</p>
            <p className="mb-1"><strong>Regia:</strong> {movie.Director}</p>
            <p><strong>Attori:</strong> {movie.Actors}</p>

            <hr className="border-secondary" />
            <h4 className="mb-3">Recensioni</h4>
            <CommentArea key={movieId} asin={movieId} />
          </Col>
        </Row>
      )}
    </div>
  )
}

export default MovieDetails