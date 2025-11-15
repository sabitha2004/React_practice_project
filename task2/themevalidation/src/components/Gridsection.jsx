import { Container, Row, Col } from "react-bootstrap";
import Gridcard from "./Gridcard";

function Gridsection() {
  return (
    <Container className="mt-4">
      <Row>
        <Col md={4} sm={12} className="mb-3">
          <Gridcard
            title="Web Development"
            subtitle="Build modern websites"
            text="Learn how to create responsive web apps using React.Master the fundamentals of HTML, CSS, and JavaScript, then dive deeper into frameworks like React and Next.js to build dynamic, scalable, and high-performing web applications for businesses and startups."
            actionLabel="Learn More"
            onAction="background"
          />
        </Col>
        <Col md={4} sm={12} className="mb-3">
          <Gridcard
            title="UI/UX Design"
            subtitle="Design that matters"
            text="Craft interfaces that delight users and improve engagement.Learn to create visually appealing and user-friendly designs using tools like Figma and Adobe XD. Understand user psychology, wireframing, prototyping, and usability testing to craft experiences users will love."
            actionLabel="Explore"
            onAction="color"
          />
        </Col>
        <Col md={4} sm={12} className="mb-3">
          <Gridcard
            title="Cloud Computing"
            subtitle="Scale with the cloud"
            text="Understand deployment strategies and DevOps practices.Explore cloud platforms like AWS, Azure, and Google Cloud to deploy, monitor, and scale applications. Gain knowledge in serverless computing, containerization with Docker, and modern DevOps practices."
            actionLabel="Get Started"
            onAction="size"
          />
        </Col>
      </Row>
    </Container>
  );
}

export default Gridsection;
