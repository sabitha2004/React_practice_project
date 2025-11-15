import { Button, Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

const Home = () => {
  const navigate = useNavigate();
  const { setShowBlog, setImage, image } = useApp();

  const goToBlog = () => {
    setShowBlog(true); // ✅ allow access
    setImage("/src/assets/full-stack-development.png");
    navigate("/blog"); // ✅ go to blog
  };

  return (
    <Container className="p-4 text-dark">
      <h2 className="heading text-center">Welcome to Full Stack Development Blog</h2>
      <img src={image} alt="home" className="img-fluid mb-4" />
      <p className="text">
        <b>Full Stack Development</b> is the process of building complete web
        applications by working on both the frontend and backend parts of a
        project. A Full Stack Developer is skilled in designing user-friendly
        interfaces with technologies like <i>HTML, CSS, JavaScript, React, or
        Angular,</i> while also managing server-side logic using <i>Java, Python, PHP,
        or Node.js.</i> Along with this, they work with databases such as <i>MySQL and
        MongoDB</i> to store and manage data efficiently. By mastering both sides of
        development, Full Stack Developers can handle end-to-end project
        requirements, making them highly valuable in today’s IT industry.
        Choosing a career in Full Stack Development not only offers wide job
        opportunities but also helps in creating scalable, responsive, and
        dynamic applications for real-world needs.
      </p>
      <Button variant="warning" onClick={goToBlog} className="d-block mx-auto">
        Read More
      </Button>
    </Container>
  );
};

export default Home;
