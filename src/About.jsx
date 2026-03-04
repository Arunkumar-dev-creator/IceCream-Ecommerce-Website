import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";


function About() {
  return (
   <div className="container">
    <section style={{ padding: "60px 0", backgroundColor: "#fff5f8" }}>
      <Container>
        <Row className="align-items-center">
          {/* Image */}
          <Col md={6} className="mb-4 mb-md-0">
            <img
              src="https://thumbs.dreamstime.com/b/holding-ice-cream-cones-under-sunset-two-hands-chocolate-raspberry-flavors-sunny-evening-busy-outdoor-event-370574051.jpg"
              alt="About Mario's Ice Cream"
              className="img-fluid rounded shadow"
            />
          </Col>

          {/* Text Content */}
          <Col md={6}>
            <h2 style={{ color: "#d6336c", marginBottom: "20px" }}>
              About Mario's Ice Cream
            </h2>
            <p style={{ fontSize: "1.1rem", lineHeight: "1.6" }}>
              At Mario's, we craft the creamiest, most delicious ice creams 
              using only the finest ingredients. From classic vanilla to 
              exotic flavors, every scoop is made with love and passion.
            </p>
            <p style={{ fontSize: "1.1rem", lineHeight: "1.6" }}>
              Whether you're treating yourself or celebrating with friends and family, 
              Mario's Ice Cream is your sweet escape into happiness.
            </p>
            <Button variant="danger" size="lg">
              Explore Flavors
            </Button>
          </Col>
        </Row>
      </Container>
    </section></div>
  );
}

export default About;
