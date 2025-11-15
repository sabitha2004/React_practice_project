import { useState } from "react";
import { useTodoContext } from "../context/TodoContext";
import { InputGroup, FormControl, Button } from "react-bootstrap";

const AddTodo = () => {
  const [input, setInput] = useState("");
  const { dispatch } = useTodoContext();

  const handleAddTodo = () => {
    if (input.trim()) {
      dispatch({
        type: "ADD_TODO",
        payload: { id: Date.now(), text: input },
      });
      setInput("");
    }
  };

  return (
    <InputGroup className="mb-3">
      <FormControl
        placeholder="Add a new task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <Button className="add-btn ms-2" variant="success" onClick={handleAddTodo}>
        Add
      </Button>
    </InputGroup>
  );
};

export default AddTodo;
