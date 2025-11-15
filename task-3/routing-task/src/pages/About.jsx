import { Accordion, Container, Row, Col } from "react-bootstrap";

const About = () => {
  return (
    <Container className="p-4 text-dark">
      <h1 className="text-center">About Us</h1>
      <Row>
        <Col xs={12} md={6}>
          <h3>Mission</h3>
          <p>
            Our mission is to empower aspiring developers and professionals with
            the knowledge and skills required to design, develop, and deploy
            complete web applications. By mastering both frontend and backend
            technologies, we aim to create developers who can build innovative,
            scalable, and user-friendly digital solutions that meet real-world
            needs.
          </p>
        </Col>
        <Col xs={12} md={6}>
          <h3>Vision</h3>
          <p>
            Our vision is to become a leading platform for Full Stack Web
            Development learning and practice, enabling individuals to grow into
            versatile professionals. We strive to create a future where every
            developer is capable of building end-to-end applications
            independently, driving innovation, and contributing to the digital
            transformation of businesses worldwide.
          </p>
        </Col>
      </Row>

      <Accordion defaultActiveKey="0" className="mt-3 bg-light text-dark">
        <Accordion.Item eventKey="0">
          <Accordion.Header>Our Team</Accordion.Header>
          <Accordion.Body className="bg-light text-dark">
            We have an amazing dedicated team working for success.
          </Accordion.Body>
        </Accordion.Item>
        <Accordion.Item eventKey="1">
          <Accordion.Header>Our History</Accordion.Header>
          <Accordion.Body className="bg-light text-dark">
            Full stack development began in the 1990s with static websites and
            separate front-end and back-end roles. In the 2000s and 2010s,
            dynamic sites and frameworks like React, Angular, and Node.js
            allowed developers to work across the full stack. Today, full stack
            developers manage everything from UI and server logic to databases
            and cloud deployment.
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>

      <h2 className="mt-4 text-center">Full Stack Development - FAQs</h2>
      <Accordion defaultActiveKey="0" className="mt-3 bg-light text-dark">
      <Accordion defaultActiveKey="0" className="mt-3 bg-light text-dark">
        <Accordion.Item eventKey="0">
          <Accordion.Header>What is Full Stack Development?</Accordion.Header>
          <Accordion.Body className="bg-light text-dark">
            Full Stack Development is the process of building both the frontend
            (user interface) and backend (server-side logic) of a web
            application, including working with databases.
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="1">
          <Accordion.Header>Which technologies are used?</Accordion.Header>
          <Accordion.Body className="bg-light text-dark">
            Common technologies include HTML, CSS, JavaScript, React, Angular
            for frontend, and Node.js, Express, Java, Python, Django, PHP,
            Laravel for backend, along with MySQL and MongoDB for databases.
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="2">
          <Accordion.Header>
            Why should I learn Full Stack Development?
          </Accordion.Header>
          <Accordion.Body className="bg-light text-dark">
            Full Stack Developers are in high demand because they can handle
            entire application development. It also offers better job
            opportunities, higher salaries, and flexibility to work on
            end-to-end projects.
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="3">
          <Accordion.Header>What skills are needed?</Accordion.Header>
          <Accordion.Body className="bg-light text-dark">
            You need knowledge of frontend, backend, databases, version control
            (Git/GitHub), deployment (AWS, Docker), and strong problem-solving
            skills.
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="4">
          <Accordion.Header>
            What career opportunities are available?
          </Accordion.Header>
          <Accordion.Body className="bg-light text-dark">
            Full Stack Developers can work as Web Developers, Software
            Engineers, Backend Developers, Frontend Developers, Application
            Architects, or even start their own freelance/business projects.
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>

      </Accordion>
    </Container>
  );
};

export default About;
