import Gridsection from "./components/Gridsection";
import { ThemeProvider } from "./context/UserContext";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  return (
    <ThemeProvider>
      <Gridsection />
    </ThemeProvider>
  );
}

export default App;
