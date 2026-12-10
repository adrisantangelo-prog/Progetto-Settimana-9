import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Navbar, Nav, Container, Form } from 'react-bootstrap'
import { FaBell, FaUserCircle } from 'react-icons/fa'

const MyNav = () => {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    const cleanQuery = query.trim()
    if (cleanQuery) {
      navigate(`/search/${encodeURIComponent(cleanQuery)}`)
      setQuery('')
    }
  }

  return (
    <Navbar expand="lg" className="netflix-nav">
      <Container fluid className="px-4">
        <Navbar.Brand as={Link} to="/" className="netflix-logo">
          NETFLIX
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/" end>Home</Nav.Link>
            <Nav.Link as={NavLink} to="/movies">Movies</Nav.Link>
            <Nav.Link as={NavLink} to="/recently-added">Recently Added</Nav.Link>
            <Nav.Link as={NavLink} to="/my-list">My List</Nav.Link>
          </Nav>

          <div className="d-flex align-items-center gap-3">
            <Form onSubmit={handleSubmit}>
              <Form.Control
                size="sm"
                type="search"
                placeholder="Cerca e premi Invio"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </Form>
            <span className="small fw-semibold">KIDS</span>
            <FaBell size={18} />
            <Link to="/profile" className="text-light" aria-label="Profilo">
              <FaUserCircle size={22} />
            </Link>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default MyNav