import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { SlBasket } from "react-icons/sl";
import { CiLaptop, CiLock } from "react-icons/ci";

function Services() {
  return (
    <section id="services" className="services section">
      <Container>
        <h2 className="section-title text-center mt-5">SERVICES</h2>
        <p className="section-paragraph text-center">
          Lorem ipsum dolor sit amet consectetur.
        </p>

        <Row className="text-center">
          <Col md={4} sm={12} className="mb-4">
            <div className="service-item">
              <SlBasket size={60} className="mb-3" />
              <h4>E-Commerce</h4>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Minima
                maxime quam architecto quo inventore harum ex magni, dicta
                impedit.
              </p>
            </div>
          </Col>

          <Col md={4} sm={12} className="mb-4">
            <div className="service-item">
              <CiLaptop size={60} className="mb-3" />
              <h4>Responsive Design</h4>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Minima
                maxime quam architecto quo inventore harum ex magni, dicta
                impedit.
              </p>
            </div>
          </Col>

          <Col md={4} sm={12} className="mb-4">
            <div className="service-item">
              <CiLock size={60} className="mb-3" />
              <h4>Web Security</h4>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Minima
                maxime quam architecto quo inventore harum ex magni, dicta
                impedit.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Services;
