import { useState } from "react";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import Button from "react-bootstrap/Button";
import { EyeFill, EyeSlashFill } from "react-bootstrap-icons";

function Passwordinput() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");

  const togglePassword = () => setShowPassword(!showPassword);

  return (
    <Form.Group controlId="formPassword">
      <Form.Label>Password</Form.Label>
      <InputGroup>
        <Form.Control
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button
          variant="outline-secondary"
          onClick={togglePassword}
          aria-label="Toggle password visibility"
        >
          {showPassword ? <EyeSlashFill /> : <EyeFill />}
        </Button>
      </InputGroup>
    </Form.Group>
  );
}

export default Passwordinput;
