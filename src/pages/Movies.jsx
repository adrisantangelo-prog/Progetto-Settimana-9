import TVShowsHeader from '../components/TVShowsHeader'
import Gallery from '../components/Gallery'

const Movies = () => (
  <>
    <TVShowsHeader title="Movies" />
    <Gallery title="Il Signore degli Anelli" search="lord of the rings" />
    <Gallery title="Jurassic Park" search="jurassic park" />
    <Gallery title="Batman" search="batman" />
  </>
)

export default Movies