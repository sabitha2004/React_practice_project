import React,{ useContext } from "react";
import { UserContext } from "./context/UserContext";
import UserForm from "./components/UserForm";
import UserCard from "./components/UserCard";
import UpdateForm from "./components/UpdateForm";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./App.css";

function App() {
  const { filtered } = useContext(UserContext);

  return (
    <div className="container py-4">
      <h3 className="mb-3">Flipkart-Style Product Cards</h3>

      <UserForm />

      {filtered.length === 0 ? (
        <div className="alert alert-warning">No matching products found.</div>
      ) : (
        <div className="row g-3">
          {filtered.map((item, idx) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={item.id ?? idx}>
              <UserCard item={item} index={idx} />
            </div>
          ))}
        </div>
      )}

      <UpdateForm />
    </div>
  );
}

export default App;