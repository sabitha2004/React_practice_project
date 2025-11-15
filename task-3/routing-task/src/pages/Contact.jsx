import { Container, Row, Col, Card } from "react-bootstrap";
import { FaPhone, FaInstagram, FaGlobe, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <Container className="p-4 text-center">
      <h2 className="mb-2 text-danger fs-3 fw-bold">Full Stack Development</h2>
      <h3 className="mb-5 text-warning"><i>Contact</i></h3>

      <Row className="g-4 justify-content-center">
        <Col xs={12} md={4}>
          <Card className="bg-dark text-white p-4 h-100 border border-primary card-hover">
            <Card.Body>
              <FaPhone size={40} className="mb-3" />
              <Card.Title>Phone</Card.Title>
              <Card.Text>+91 9876543210</Card.Text>
            </Card.Body>
          </Card>
        </Col>
              <Col md={4}>
          <Card className="bg-dark text-white p-4 h-100 border border-primary card-hover">
            <Card.Body>
              <FaInstagram size={40} className="mb-3" />
              <Card.Title>Instagram</Card.Title>
              <Card.Text>@sabitha.dev</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="bg-dark text-white p-4 h-100 border border-primary card-hover">
            <Card.Body>
              <FaGlobe size={40} className="mb-3" />
              <Card.Title>Website</Card.Title>
              <Card.Text>www.sabithaportfolio.com</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="bg-dark text-white p-4 h-100 border border-primary card-hover">
            <Card.Body>
              <FaEnvelope size={40} className="mb-3" />
              <Card.Title>Email</Card.Title>
              <Card.Text>sabitha@example.com</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="bg-dark text-white p-4 h-100 border border-primary card-hover">
            <Card.Body>
              <FaMapMarkerAlt size={40} className="mb-3" />
              <Card.Title>Address</Card.Title>
              <Card.Text>123, Main Street, Chennai</Card.Text>
            </Card.Body>
          </Card>
        </Col>

      </Row>
    </Container>
  );
};

export default Contact;
