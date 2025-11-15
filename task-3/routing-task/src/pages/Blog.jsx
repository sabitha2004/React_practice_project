import { Container, Card } from "react-bootstrap";
import { useApp } from "../context/AppContext";

const Blog = () => {
  const { image } = useApp();

  return (
    <Container className="p-4 text-dark">
      <h2 className="mb-4 text-center">Full Stack Development: A Complete Guide</h2>
      <img src={image} alt="blog" className="img-fluid mb-4" />

      <Card className="mb-3 text-dark">
        <Card.Body>
          <Card.Text>
            In today’s digital era, <strong><i>Full Stack Development</i></strong> has become a must-have skill for building
            scalable and user-friendly web applications. A Full Stack Developer works on both the
            <strong> frontend</strong> and <strong>backend</strong>, which means they are capable of handling design, logic,
            and data. On the frontend side, technologies like <strong>HTML5, CSS3, JavaScript, React,</strong> and
            <strong> Angular</strong> help in creating responsive layouts, interactive designs, and smooth user
            experiences. On the backend, powerful frameworks such as <strong>Java Spring Boot, Node.js, Django,</strong>
            and <strong>PHP</strong> are used to build secure APIs, manage business logic, and connect with databases.
            Speaking of databases, <strong>MySQL, MongoDB,</strong> and <strong>PostgreSQL</strong> play a huge role in
            storing, retrieving, and managing application data efficiently. By learning all these layers together,
            developers can build applications that are complete, reliable, and scalable for real-world needs.
          </Card.Text>
        </Card.Body>
      </Card>

      <Card className="mb-3 text-dark">
    <Card.Body>
      <Card.Text>
        <strong><i>Full Stack Developers</i></strong> are highly valued because they understand the
        <strong> entire application lifecycle</strong> — from designing user interfaces to deploying applications on
        servers. Their ability to work on both user-facing components and server-side logic makes them
        adaptable across multiple industries like e-commerce, healthcare, finance, and education. Startups
        love hiring them because a single developer can handle more tasks, while big companies value their
        versatility and problem-solving skills.It also gives individuals the freedom to build <strong>end-to-end projects independently</strong>, such as
        portfolio websites, blogging platforms, or even full-scale business applications. More importantly,
        learning Full Stack is not about memorizing multiple technologies; it is about understanding how
        every layer of the stack — frontend, backend, and database — works together to deliver
        <strong> modern, scalable, and responsive web solutions</strong>. This combination of knowledge and practice
        makes Full Stack Development one of the most rewarding and future-proof career paths in the IT world.
      </Card.Text>
    </Card.Body>
  </Card>

    </Container>
  );
};

export default Blog;
