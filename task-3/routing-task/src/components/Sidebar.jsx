import { Nav } from "react-bootstrap";
import { Link } from "react-router-dom";
import { BsHouse, BsInfoCircle, BsJournalText, BsTelephone } from "react-icons/bs";

const Sidebar = () => {
  return (
    <div className="sidebar line d-flex flex-column p-3 bg-dark fs-4">
      <h3 className="mb-4 text-danger text-center"><i>Fullstack Development</i></h3>
      <Nav className="flex-column">
        <Nav.Link as={Link} to="/" className="text-white"><BsHouse /> Home</Nav.Link>
        <Nav.Link as={Link} to="/about" className="text-white"><BsInfoCircle /> About Us</Nav.Link>
        <Nav.Link as={Link} to="/blog" className="text-white"><BsJournalText /> Blog</Nav.Link>
        <Nav.Link as={Link} to="/contact" className="text-white"><BsTelephone /> Contact</Nav.Link>
      </Nav>
    </div>
  );
};

export default Sidebar;
