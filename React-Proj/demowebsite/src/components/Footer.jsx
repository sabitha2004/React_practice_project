import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { FaTwitter, FaFacebookF, FaLinkedinIn } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-light text-dark py-4">
      <Container>
        <Row className="align-items-center text-center text-md-start">
          <Col md={4} className="mb-3 mb-md-0">
            <p className="mb-0">Copyright © My Website 2025</p>
          </Col>
          <Col md={4} className="mb-3 mb-md-0 text-center">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-dark me-3 fs-5"
            >
              <FaTwitter />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-dark me-3 fs-5"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-dark fs-5"
            >
              <FaLinkedinIn />
            </a>
          </Col>
          <Col md={4} className="text-md-end">
            <a href="#privacy" className="text-dark me-3 text-decoration-none">
              Privacy Policy
            </a>
            <a href="#terms" className="text-dark text-decoration-none">
              Terms of Use
            </a>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
