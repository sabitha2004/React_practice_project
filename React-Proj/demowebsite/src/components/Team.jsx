import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { AiFillTwitterCircle } from "react-icons/ai";
import { FaFacebook, FaLinkedin } from "react-icons/fa";

import team1 from "/public/team/1.jpg";
import team2 from "/public/team/2.jpg";
import team3 from "/public/team/3.jpg";

function Team() {
  return (
    <section id="team" className="team section">
      <Container>
        <h2 className="section-title text-center mb-4">OUR AMAZING TEAM</h2>

        <Row className="g-4 text-center">
          <Col md={4}>
            <div className="team-member">
              <img src={team1} alt="team-1" className="img-fluid rounded-circle mb-3" style={{ width: "150px", height: "150px", objectFit: "cover" }} />
              <h3>Parveen Anand</h3>
              <p>Lead Designer</p>
              <div className="social-icons">
                <AiFillTwitterCircle size={28} style={{ margin: "0 5px" }} />
                <FaFacebook size={26} style={{ margin: "0 5px" }} />
                <FaLinkedin size={26} style={{ margin: "0 5px" }} />
              </div>
            </div>
          </Col>

          <Col md={4}>
            <div className="team-member">
              <img src={team2} alt="team-2" className="img-fluid rounded-circle mb-3"  style={{ width: "150px", height: "150px", objectFit: "cover" }} />
              <h3>Diana Petersen</h3>
              <p>Lead Marketer</p>
              <div className="social-icons">
                <AiFillTwitterCircle size={28} style={{ margin: "0 5px" }} />
                <FaFacebook size={26} style={{ margin: "0 5px" }} />
                <FaLinkedin size={26} style={{ margin: "0 5px" }} />
              </div>
            </div>
          </Col>

          <Col md={4}>
            <div className="team-member">
              <img src={team3} alt="team-3" className="img-fluid rounded-circle mb-3"   style={{ width: "150px", height: "150px", objectFit: "cover" }} />
              <h3>Larry Parker</h3>
              <p>Lead Developer</p>
              <div className="social-icons">
                <AiFillTwitterCircle size={28} style={{ margin: "0 5px" }} />
                <FaFacebook size={26} style={{ margin: "0 5px" }} />
                <FaLinkedin size={26} style={{ margin: "0 5px" }} />
              </div>
            </div>
          </Col>
        </Row>

        <p className="text-center mt-4">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aut eaque,
          laboriosam veritatis, quos non quis ad perspiciatis, totam corporis
          ea, alias ut unde.
        </p>
      </Container>
    </section>
  );
}

export default Team;
