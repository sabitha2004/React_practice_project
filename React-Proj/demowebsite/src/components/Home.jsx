import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";

function Home() {
  return (
    <header id="home" className="home bg-dark text-white text-center" style={{ height: "100vh" }}>
      <div className="overlay d-flex align-items-center" style={{ height: "100%", background: "rgba(0,0,0,0.5)"}}>
        <Container>
          <Row className="justify-content-center">
            <Col md={8}>
              <p className="display">Welcome to Our Studio!</p>
              <p className="lead fs-bold">IT'S NICE TO MEET YOU</p>
              <Button href="#services" variant="warning" size="lg" style={{color:"white"}}>
                TELL ME MORE
              </Button>
            </Col>
          </Row>
        </Container>
      </div>
    </header>
  );
}

export default Home;
