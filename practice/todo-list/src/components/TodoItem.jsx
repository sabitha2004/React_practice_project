import { useState } from "react";
import { useTodoContext } from "../context/TodoContext";
import { ListGroup, Button, FormControl, InputGroup } from "react-bootstrap";
import { BsPencilSquare } from "react-icons/bs";
import { RxCross2 } from "react-icons/rx";
import { BsFillSave2Fill } from "react-icons/bs";

const TodoItem = ({ todo }) => {
  const { dispatch } = useTodoContext();
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(todo.text);

  const handleRemove = () => {
    dispatch({ type: "REMOVE_TODO", payload: todo.id });
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    if (editedText.trim()) {
      dispatch({
        type: "EDIT_TODO",
        payload: { id: todo.id, text: editedText },
      });
      setIsEditing(false);
    }
  };

  return (
    <ListGroup.Item className="d-flex justify-content-between align-items-center">
      {isEditing ? (
        <InputGroup>
          <FormControl
            type="text"
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
          />
          <Button variant="warning" onClick={handleSave}>
            <BsFillSave2Fill />
          </Button>
        </InputGroup>
      ) : (
        <>
          <span>{todo.text}</span>
          <div>
            <Button
              variant="primary"
              size="sm"
              className="me-2"
              onClick={handleEdit}
            >
             <BsPencilSquare />
            </Button>
            <Button variant="danger" size="sm" onClick={handleRemove}>
              <RxCross2 />
            </Button>
          </div>
        </>
      )}
    </ListGroup.Item>
  );
};

export default TodoItem;
