import { useParams } from 'react-router-dom'
import TVShowsHeader from '../components/TVShowsHeader'
import Gallery from '../components/Gallery'

const SearchResults = () => {
  const { query } = useParams()

  return (
    <>
      <TVShowsHeader title={`Risultati per "${query}"`} />
      <Gallery key={query} title="Search results" search={query} showAll />
    </>
  )
}

export default SearchResults