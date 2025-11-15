import { useForm } from "react-hook-form";
import { Form, Button, Container, Row, Col } from "react-bootstrap";

function RegistrationForm() {
  const {
    register,
    handleSubmit,
    trigger,
    setFocus,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    alert("Form Submitted Successfully!");
    reset();
  };

  const handleValidation = async (name, nextField) => {
    const isValid = await trigger(name);
    if (isValid && nextField) setFocus(nextField);
  };

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={6}>
          <div className="p-4 border rounded bg-light shadow">
            <h2 className="text-center mb-4">Registration Form</h2>
            <Form onSubmit={handleSubmit(onSubmit)}>
              <Form.Group className="mb-3" controlId="name">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your name"
                  {...register("name", {
                    required: "Name is required",
                    pattern: {
                      value: /^[A-Za-z ]+$/,
                      message: "Only letters allowed",
                    },
                  })}
                  onBlur={() => handleValidation("name", "email")}
                  isInvalid={!!errors.name}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.name?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className="mb-3" controlId="email">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter your email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Invalid email format",
                    },
                  })}
                  onBlur={() => handleValidation("email", "password")}
                  isInvalid={!!errors.email}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.email?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className="mb-3" controlId="password">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Enter password"
                  {...register("password", {
                    required: "Password is required",
                    pattern: {
                      value: /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/,
                      message: "Min 6 chars, include letters & numbers and 1 atleast 1 special character",
                    },
                  })}
                  onBlur={() => handleValidation("password", "dob")}
                  isInvalid={!!errors.password}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.password?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className="mb-3" controlId="dob">
                <Form.Label>Date of Birth</Form.Label>
                <Form.Control
                  type="date"
                  {...register("dob", {
                    required: "Date of birth is required",
                  })}
                  onBlur={() => handleValidation("dob", "phone")}
                  isInvalid={!!errors.dob}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.dob?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className="mb-3" controlId="phone">
                <Form.Label>Phone Number</Form.Label>
                <Form.Control
                  type="tel"
                  placeholder="Enter 10 digit phone number"
                  {...register("phone", {
                    required: "Phone number is required",
                    pattern: {
                      value: /^[0-9]{10}$/,
                      message: "Phone must be 10 digits",
                    },
                  })}
                  onBlur={() => handleValidation("phone", "address")}
                  isInvalid={!!errors.phone}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.phone?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className="mb-3" controlId="address">
                <Form.Label>Address</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Enter your address"
                  {...register("address", {
                    required: "Address is required",
                  })}
                  onBlur={() => handleValidation("address", "gender")}
                  isInvalid={!!errors.address}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.address?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Gender</Form.Label>
                <div>
                  <Form.Check
                    inline
                    label="Male"
                    type="radio"
                    value="Male"
                    {...register("gender", { required: "Select gender" })}
                    onBlur={() => handleValidation("gender", "country")}
                    isInvalid={!!errors.gender}
                  />
                  <Form.Check
                    inline
                    label="Female"
                    type="radio"
                    value="Female"
                    {...register("gender", { required: "Select gender" })}
                    onBlur={() => handleValidation("gender", "country")}
                    isInvalid={!!errors.gender}
                  />
                </div>
                {errors.gender && (
                  <div className="text-danger">{errors.gender.message}</div>
                )}
              </Form.Group>
              <Form.Group className="mb-3" controlId="country">
                <Form.Label>Select Country</Form.Label>
                <Form.Select
                  {...register("country", {
                    required: "Please select a country",
                  })}
                  onBlur={() => handleValidation("country", "terms")}
                  isInvalid={!!errors.country}
                >
                  <option value="">--Select--</option>
                  <option value="India">India</option>
                  <option value="USA">USA</option>
                  <option value="UK">UK</option>
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  {errors.country?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Check
                  type="checkbox"
                  label="I accept terms & conditions"
                  {...register("terms", {
                    required: "You must accept terms",
                  })}
                  onBlur={() => handleValidation("terms", "file")}
                  isInvalid={!!errors.terms}
                />
                {errors.terms && (
                  <div className="text-danger">{errors.terms.message}</div>
                )}
              </Form.Group>
              <Form.Group className="mb-3" controlId="file">
                <Form.Label>Upload File</Form.Label>
                <Form.Control
                  type="file"
                  {...register("file", { required: "File is required" })}
                  isInvalid={!!errors.file}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.file?.message}
                </Form.Control.Feedback>
              </Form.Group>
              <Button type="submit" variant="success" className="w-100">
                Submit
              </Button>
            </Form>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default RegistrationForm;
