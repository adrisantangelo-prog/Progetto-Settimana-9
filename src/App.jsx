import { Routes, Route } from 'react-router-dom'
import { Container } from 'react-bootstrap'
import MyNav from './components/MyNav'
import MyFooter from './components/MyFooter'
import Home from './pages/Home'
import Movies from './pages/Movies'
import Profile from './pages/Profile'
import MovieDetails from './pages/MovieDetails'
import SearchResults from './pages/SearchResults'
import NotFound from './pages/NotFound'

function App() {
  return (
    <>
      <MyNav />

      <Container fluid className="px-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/movie-details/:movieId" element={<MovieDetails />} />
          <Route path="/search/:query" element={<SearchResults />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Container>

      <MyFooter />
    </>
  )
}

export default App
