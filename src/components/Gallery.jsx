import { Component } from "react";
import { Row, Col, Modal, CloseButton, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { buildOmdbUrl } from "../config";
import Loading from "./Loading";
import ErrorAlert from "./ErrorAlert";
import CommentArea from "./CommentArea";

class Gallery extends Component {
  state = {
    movies: [],
    isLoading: true,
    errorMessage: "",
    selectedMovie: null,
  };

  componentDidMount() {
    this.fetchMovies();
  }

  fetchMovies = async () => {
    try {
      const response = await fetch(
        buildOmdbUrl({ s: this.props.search, type: "movie" }),
      );
      const data = await response.json();

      if (data.Response === "False") {
        throw new Error(data.Error);
      }
      if (!response.ok) {
        throw new Error("Errore di rete: " + response.status);
      }

      const withPoster = data.Search.filter((movie) => movie.Poster !== "N/A");
      this.setState({ movies: withPoster, isLoading: false });
    } catch (error) {
      this.setState({ errorMessage: error.message, isLoading: false });
    }
  };

  render() {
    const { title, showAll } = this.props;
    const { movies, isLoading, errorMessage, selectedMovie } = this.state;
    const visibleMovies = showAll ? movies : movies.slice(0, 6);

    return (
      <section className="mb-4">
        <h4 className="mb-2">{title}</h4>

        {isLoading && <Loading />}
        {errorMessage && <ErrorAlert message={errorMessage} />}

        {!isLoading && !errorMessage && (
          <Row className="g-2">
            {visibleMovies.map((movie) => (
              <Col xs={6} md={4} lg={2} key={movie.imdbID}>
                <img
                  src={movie.Poster}
                  alt={movie.Title}
                  className="movie-poster"
                  onClick={() => this.setState({ selectedMovie: movie })}
                />
              </Col>
            ))}
          </Row>
        )}

        {/* EXTRA: commenti */}
        <Modal
          show={selectedMovie !== null}
          onHide={() => this.setState({ selectedMovie: null })}
          centered
          size="lg"
          contentClassName="netflix-modal"
        >
          {selectedMovie && (
            <>
              <div
                className="modal-hero"
                style={{ backgroundImage: `url(${selectedMovie.Poster})` }}
              >
                <CloseButton
                  className="modal-hero-close"
                  aria-label="Chiudi"
                  onClick={() => this.setState({ selectedMovie: null })}
                />
                <div className="d-flex align-items-end gap-3">
                  <img
                    src={selectedMovie.Poster}
                    alt=""
                    className="modal-poster"
                  />
                  <div>
                    <h5 className="mb-1">{selectedMovie.Title}</h5>
                    <span className="text-light opacity-75 small">
                      {selectedMovie.Year} · Recensioni
                    </span>
                    <div>
                      <Button
                        as={Link}
                        to={`/movie-details/${selectedMovie.imdbID}`}
                        variant="light"
                        size="sm"
                        className="mt-2"
                        onClick={() => this.setState({ selectedMovie: null })}
                      >
                        Dettagli film
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              <Modal.Body className="px-4">
                <CommentArea asin={selectedMovie.imdbID} />
              </Modal.Body>
            </>
          )}
        </Modal>
      </section>
    );
  }
}

export default Gallery;
