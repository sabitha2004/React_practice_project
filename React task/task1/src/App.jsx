import Userform from "./components/Userform";
import Validationform from "./components/Validationform";
import Passwordinput from "./components/Passwordinput";
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'

function App() {
  return (
    <div>
      <Userform />
      <Validationform />
      <Passwordinput />
    </div>
  );
}

export default App;
