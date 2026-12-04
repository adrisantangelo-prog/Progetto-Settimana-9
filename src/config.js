//OMDb
export const OMDB_URL = 'https://www.omdbapi.com/'

export const buildOmdbUrl = (params) =>
    `${OMDB_URL}?${new URLSearchParams({ apikey: import.meta.env.VITE_OMDB_KEY, ...params})}`

// Strive School (extra commenti, come in EpiBooks)
export const COMMENTS_URL = 'https://striveschool-api.herokuapp.com/api/comments/'

export const TOKEN = import.meta.env.VITE_API_TOKEN

export const authHeaders = () => ({
    Authorization: `Bearer ${TOKEN}`
})
