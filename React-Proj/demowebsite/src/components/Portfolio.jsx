import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";

import img1 from "/public/portfolio/1.jpg";
import img2 from "/public/portfolio/2.jpg";
import img3 from "/public/portfolio/3.jpg";
import img4 from "/public/portfolio/4.jpg";
import img5 from "/public/portfolio/5.jpg";
import img6 from "/public/portfolio/6.jpg";

function Portfolio() {
  const projects = [
    { id: 1, img: img1, title: "Threads", subtitle: "Illustration" },
    { id: 2, img: img2, title: "Explore", subtitle: "Graphic Design" },
    { id: 3, img: img3, title: "Finish", subtitle: "Identity" },
    { id: 4, img: img4, title: "Lines", subtitle: "Branding" },
    { id: 5, img: img5, title: "Southwest", subtitle: "Website Design" },
    { id: 6, img: img6, title: "Window", subtitle: "Photography" },
  ];

  return (
    <section id="portfolio" className="portfolio section">
      <Container>
        <h2 className="section-title text-center">PORTFOLIO</h2>
        <p className="section-subtitle text-center">
          Lorem ipsum dolor sit amet consectetur.
        </p>

        <Row>
          {projects.map((project) => (
            <Col key={project.id} md={4} sm={6} xs={12} className="mb-4">
              <Card className="h-100 shadow-sm gradient-border">
                <Card.Img variant="top" src={project.img} alt={project.title} />
                <Card.Body className="text-center">
                  <Card.Title>{project.title}</Card.Title>
                  <Card.Text>{project.subtitle}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Portfolio;
