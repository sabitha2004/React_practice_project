import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

function Contact() {
  return (
    <section id="contact" className="contact py-5">
      <Container>
        <h2 className="text-center mb-3">CONTACT US</h2>
        <p className="text-center text-white mb-4">
          Lorem ipsum dolor sit amet consectetur.
        </p>

        <Form className="contact-form">
          <Row>
            <Col md={6} xs={12} className="mb-3">
              <Form.Group className="mb-3" controlId="formName">
                <Form.Control type="text" placeholder="Your Name *" required />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Control type="email" placeholder="Your Email *" required />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formPhone">
                <Form.Control type="tel" placeholder="Your Phone *" required />
              </Form.Group>
            </Col>
            <Col md={6} xs={12} className="mb-3">
              <Form.Group controlId="formMessage">
                <Form.Control
                  as="textarea"
                  rows={6}
                  placeholder="Your Message *"
                  required
                />
              </Form.Group>
            </Col>
          </Row>
          <div className="text-center">
            <Button type="submit" variant="warning" size="lg" style={{color: "white"}}>
              Send Message
            </Button>
          </div>
        </Form>
      </Container>
    </section>
  );
}

export default Contact;
