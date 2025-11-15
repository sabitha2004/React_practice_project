import { Container, Row, Col, Card, ListGroup } from "react-bootstrap";

function Home() {
  return (
    <Container className="mt-5">
      <Row className="mb-4">
        <Col>
          <h1 className="text-center">Welcome!!!</h1>
          <p className="text-center text-muted">
            This is the <strong>Home Page</strong>. You can explore the app using
            the navigation bar above.
          </p>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={{ span: 8, offset: 2 }}>
          <Card>
            <Card.Header as="h5">Features</Card.Header>
            <ListGroup variant="flush">
              <ListGroup.Item>Home page</ListGroup.Item>
              <ListGroup.Item>Login with email & password</ListGroup.Item>
              <ListGroup.Item>Protected Dashboard (only logged-in users can view)</ListGroup.Item>
              <ListGroup.Item>Logout option from Dashboard</ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={{ span: 8, offset: 2 }}>
          <Card bg="light">
            <Card.Body>
              <Card.Title>Note:</Card.Title>
              <Card.Text>
                To access the Dashboard, please login first with:
              </Card.Text>
              <p>
                <b>Email:</b> admin@gmail.com
              </p>
              <p>
                <b>Password:</b> 1234
              </p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Home;
