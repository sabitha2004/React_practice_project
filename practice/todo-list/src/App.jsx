import { Container, Row, Col, Card } from "react-bootstrap";
import { TodoProvider } from './context/TodoContext';
import TodoList from './components/TodoList';
import AddTodo from './components/AddTodo';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

const App = () => {
  return (
    <TodoProvider>
      <Container className="mt-5">
        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={8} lg={6}>
            <Card className="shadow border-0 rounded-4 custom-card">
              <Card.Body>
                <h1 className="text-center text-dark mb-4">Todo List</h1>
                <AddTodo />
                <TodoList />
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </TodoProvider>
  );
};

export default App;
