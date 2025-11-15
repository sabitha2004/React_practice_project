import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import about1 from "/public/about/1.jpg";
import about2 from "/public/about/2.jpg";
import about3 from "/public/about/3.jpg";
import about4 from "/public/about/4.jpg";

function About() {
  return (
    <section id="about" className="about section py-5">
      <Container>
        <h2 className="text-center fw-bold mb-3">ABOUT</h2>
        <p className="text-center text-muted mb-5">
          Lorem ipsum dolor sit amet consectetur.
        </p>
        <Row className="align-items-center mb-5">
          <Col md={2} className="text-center">
            <img
              src={about1}
              alt="About 1"
              className="rounded-circle shadow"
              style={{ width: "120px", height: "120px", objectFit: "cover" }}
            />
          </Col>
          <Col md={10} className="position-relative">
            <div className="gradient-border bg-light p-4 m-4 shadow position-relative">
              <h5>2009-2011</h5>
              <h4>Our Humble Beginnings</h4>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Integer nec odio. Praesent libero.
              </p>
            </div>
          </Col>
        </Row>
        <Row className="align-items-center mb-5 flex-row-reverse">
          <Col md={2} className="text-center">
            <img
              src={about2}
              alt="About 2"
              className="rounded-circle shadow"
              style={{ width: "120px", height: "120px", objectFit: "cover"}}
            />
          </Col>
          <Col md={10}>
            <div className="gradient-border bg-light p-4 m-4 shadow position-relative">
              <h5>March 2011</h5>
              <h4>An Agency is Born</h4>
              <p>
                Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh
                elementum imperdiet.
              </p>
            </div>
          </Col>
        </Row>
        <Row className="align-items-center mb-5">
          <Col md={2} className="text-center">
            <img
              src={about3}
              alt="About 3"
              className="rounded-circle shadow"
              style={{ width: "120px", height: "120px", objectFit: "cover" }}
            />
          </Col>
          <Col md={10}>
            <div className="gradient-border bg-light p-4 m-4 shadow position-relative g-3">
              <h5>December 2015</h5>
              <h4>Transition to Full Service</h4>
              <p>
                Maecenas malesuada. Praesent congue erat at massa. Sed cursus
                turpis vitae tortor.
              </p>
            </div>
          </Col>
        </Row>
        <Row className="align-items-center mb-5 flex-row-reverse">
          <Col md={2} className="text-center">
            <img
              src={about4}
              alt="About 4"
              className="rounded-circle shadow"
              style={{ width: "120px", height: "120px", objectFit: "cover" }}
            />
          </Col>
          <Col md={10}>
            <div className="gradient-border bg-light p-4 m-4 shadow position-relative g-3">
              <h5>July 2020</h5>
              <h4>Phase Two Expansion</h4>
              <p>
                Fusce fermentum. Praesent metus tellus, elementum eu, semper a,
                adipiscing nec.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default About;
