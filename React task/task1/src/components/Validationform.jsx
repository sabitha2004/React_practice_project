import { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import "bootstrap/dist/css/bootstrap.min.css";

function Validationform() {
  const [value, setValue] = useState("");
  const [isValid, setIsValid] = useState(null);

  const handleChange = (e) => {
    const input = e.target.value;
    setValue(input);
    if (input.length >= 6) {
      setIsValid(true);
    } else {
      setIsValid(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid) {
      console.log("Form submitted successfully!");
    } else {
      console.log("Please enter at least 6 characters.");
    }
  };

  return (
    <Container fluid className=" heading d-flex justify-content-end align-items-center min-vh-100">
      <Row className="w-100">
        <Col xs={12} sm={10} md={6} lg={4} className="mx-auto">
          <Form
            onSubmit={handleSubmit}
            className=" content p-4 shadow rounded"
          >
            <Form.Group controlId="validationInput">
              <h3 className="text">Validation Input</h3> 
              <Form.Label className="text-light fw-bold">Enter Text</Form.Label>
              <Form.Control
                type="text"
                value={value}
                onChange={handleChange}
                placeholder="Type something..."
                className={
                  isValid === null ? "" : isValid ? "is-valid" : "is-invalid"
                }
              />
              {isValid === false && (
                <Form.Text className="text-danger">
                  Minimum 6 characters required.
                </Form.Text>
              )}
            </Form.Group>

            <Button type="submit" className="mt-3 w-100">
              Submit
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
}

export default Validationform;
