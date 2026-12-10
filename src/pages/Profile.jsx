import { Link } from 'react-router-dom'
import { Button } from 'react-bootstrap'
import { FaUserCircle } from 'react-icons/fa'

const Profile = () => (
  <div className="text-center my-5">
    <FaUserCircle size={90} className="mb-3" />
    <h2>Il mio profilo</h2>
    <p className="text-secondary">
      {import.meta.env.VITE_USER_EMAIL || 'Utente Netflix'}
    </p>
    <Button as={Link} to="/" variant="danger">
      Torna alla Home
    </Button>
  </div>
)

export default Profile