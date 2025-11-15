import { ListGroup } from "react-bootstrap";
import { useTodoContext } from "../context/TodoContext";
import TodoItem from "../components/TodoItem";

const TodoList = () => {
  const { state } = useTodoContext();

  return (
    <ListGroup className="mt-3">
      {state.todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ListGroup>
  );
};

export default TodoList;
