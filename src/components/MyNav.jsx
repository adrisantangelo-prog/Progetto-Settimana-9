import { Component } from "react";
import { Navbar, Nav, Container, Form } from "react-bootstrap";
import { FaBell, FaUserCircle } from "react-icons/fa";

class MyNav extends Component {
    state = {
        query: '',
    }

    handleSubmit = (e) => {
        e.preventDefault()
        this.props.onSearch(this.state.query)
    }

    render() {
        return (
            <Navbar expand='lg' className="netflix-nav">
                <Container fluid className="px-4">
                    <Navbar.Brand href="#" className="netflix-logo">
                        NETFLIX
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="main-nav"/>
                    <Navbar.Collapse id="main-nav">
                        <Nav className="me-auto">
                            <Nav.Link href="#">Home</Nav.Link>
                            <Nav.Link href="#" active>TV Shows</Nav.Link>
                            <Nav.Link href="#">Movies</Nav.Link>
                            <Nav.Link href="#">Recently Added</Nav.Link>
                            <Nav.Link href="#">My List</Nav.Link>
                        </Nav>

                        <div className="d-flex align-items-center gap-3">
                            <Form onSubmit={this.handleSubmit}>
                                <Form.Control
                                  size="sm"
                                  type="search"
                                  placeholder="Cerca e premi Invio"
                                  value={this.state.query}
                                  onChange={(e) => this.setState({ query: e.target.value })}
                                />
                            </Form>
                            <span className="small fw-semibold">KIDS</span>
                            <FaBell size={18}/>
                            <FaUserCircle size={22}/>
                        </div>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        )
    }
}

export default MyNav