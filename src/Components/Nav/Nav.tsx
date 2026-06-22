
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function Navsection() {
    return (
        <div>
            <Navbar expand="md" >
                <Container fluid className="gap-6 justify-content-between">
                    <div>
                        <Navbar.Brand href="#home" className='fw-bold mainColor'>Digital Agency</Navbar.Brand>
                    </div>
                    <div>
                        <Navbar.Toggle aria-controls="basic-navbar-nav"/>
                        <Navbar.Collapse id="basic-navbar-nav">
                            <Nav className="me-auto mainColor ">
                                <Nav.Link href="#home">Home</Nav.Link>
                                <Nav.Link href="#About">About</Nav.Link>
                                <Nav.Link href="#Testimonials">Testimonials</Nav.Link>
                                <Nav.Link href="#contact">contact</Nav.Link>
                            </Nav>
                        </Navbar.Collapse>
                    </div>
                </Container>
            </Navbar>


        </div>
    )
}

export default Navsection
