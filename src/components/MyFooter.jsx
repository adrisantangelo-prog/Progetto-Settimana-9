import { Container, Row, Col, Button } from "react-bootstrap";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const columns = [
  ['Audio and Subtitles', 'Media Center', 'Privacy', 'Contact us'],
  ['Audio Description', 'Investor Relations', 'Legal Notices'],
  ['Help Center', 'Jobs', 'Cookie Preferences'],
  ['Gift Cards', 'Terms of Use', 'Corporate Information'],
]


const MyFooter = () => (
    <footer className="netflix-footer mt-5 py-4">
        <Container style={{ maxWidth: '900px' }}>
            <div className="d-flex gap-3 fs-5 mb-3 text-secondary">
                <FaFacebook />
                <FaInstagram />
                <FaTwitter />
                <FaYoutube />
            </div>

       <Row xs={2} md={4}>
        {columns.map((links, index) => (
          <Col key={index}>
            {links.map((link) => (
              <a key={link} href="#" className="d-block mb-2">
                {link}
              </a>
            ))}
          </Col>
        ))}
      </Row>

      <Button variant="outline-secondary" size="sm" className="rounded-0 my-3">
        Service Code
      </Button>
      <p className="small text-secondary mb-0">
        © 1997-{new Date().getFullYear()} Netflix, Inc.
      </p>
        </Container>
    </footer>
)

export default MyFooter