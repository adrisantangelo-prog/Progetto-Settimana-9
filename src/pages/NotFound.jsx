import { useNavigate } from 'react-router-dom'
import { Button } from 'react-bootstrap'

const NotFound = () => {
  const navigate = useNavigate()

  return (
    <div className="text-center my-5">
      <h1 className="display-1 fw-bold text-danger">404</h1>
      <p className="fs-5">Ops, questa pagina non esiste.</p>
      <Button variant="outline-light" onClick={() => navigate('/')}>
        Torna alla Home
      </Button>
    </div>
  )
}

export default NotFound