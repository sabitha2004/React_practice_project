import { useState } from "react";
import { Form, Button, Container, Row, Col } from "react-bootstrap";

function UserForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
  };

  return (
    <div className="center-container">
      <Container>
        <Row className="justify-content-md-center mx-auto">
          <Col md={6}>
            <div className="form-box">
              <h3 className="mb-4 text-light">User Form</h3> 
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="formName">
                  <Form.Label className="text-light fw-bold">Name</Form.Label>
                  <Form.Control
                    className="input"
                    style={{ width: "90%"}}
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formEmail">
                  <Form.Label className="text-light fw-bold">Email</Form.Label>
                  <Form.Control
                    className="input"
                    style={{ width: "90%" }}
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formPassword">
                  <Form.Label className="text-light fw-bold">Password</Form.Label>
                  <Form.Control
                    className="input"
                    style={{ width: "90%" }}
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <div className="d-grid gap-2">
                  <Button variant="success" type="submit" className="w-100">
                    Submit
                  </Button>
                </div>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default UserForm;
