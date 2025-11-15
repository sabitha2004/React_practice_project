import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'

function App() {
  return (
    <BrowserRouter>
      
      <nav className="p-3 bg-dark text-white">
        <Link to="/dashboard" className="me-3 text-white">Dashboard</Link>
        <Link to="/dashboard/profile" className="me-3 text-white">Profile</Link>
        <Link to="/dashboard/settings" className="text-white">Settings</Link>
      </nav>

      
      <Routes>
       
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
