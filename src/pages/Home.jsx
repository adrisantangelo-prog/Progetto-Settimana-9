import TVShowsHeader from '../components/TVShowsHeader'
import Gallery from '../components/Gallery'

const Home = () => (
  <>
    <TVShowsHeader title="TV Shows" />
    <Gallery title="Harry Potter" search="harry potter" />
    <Gallery title="Avengers" search="avengers" />
    <Gallery title="Star Wars" search="star wars" />
  </>
)

export default Home