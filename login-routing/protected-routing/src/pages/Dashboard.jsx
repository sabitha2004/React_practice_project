import { useAuth } from "../context/AuthContext";
import { Container, Row, Col, Card, Button, ListGroup } from "react-bootstrap";

function Dashboard() {
  const { logout } = useAuth();

  return (
    <Container className="mt-5">
      <Row className="mb-4">
        <Col>
          <h1 className="text-center">Dashboard</h1>
          <p className="text-center text-muted">
            Welcome! You are now logged in and can access protected content.
          </p>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={{ span: 6, offset: 3 }}>
          <Card>
            <Card.Header as="h5">User Info</Card.Header>
            <ListGroup variant="flush">
              <ListGroup.Item>
                <b>Role:</b> Admin
              </ListGroup.Item>
              <ListGroup.Item>
                <b>Email:</b> admin@example.com
              </ListGroup.Item>
              <ListGroup.Item>
                <b>Status:</b> Logged In
              </ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={{ span: 6, offset: 3 }}>
          <Card>
            <Card.Header as="h5">Quick Links</Card.Header>
            <ListGroup variant="flush">
              <ListGroup.Item>Settings</ListGroup.Item>
              <ListGroup.Item>Manage Data</ListGroup.Item>
              <ListGroup.Item>Messages</ListGroup.Item>
              <ListGroup.Item>Calendar</ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={{ span: 6, offset: 3 }} className="text-center">
          <Button variant="danger" size="lg" onClick={logout}>
            Logout
          </Button>
        </Col>
      </Row>
    </Container>
  );
}

export default Dashboard;
