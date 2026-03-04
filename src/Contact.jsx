import React from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import NavScrollExample from "./NavScrollExample";
import Caro from "./Caro";
import Footer from "./Footer";

function Contact() {
  return (<>
  <NavScrollExample/>
  <Caro/>
    <Container
      className="py-5"
      style={{
        backgroundColor: "whitesmoke",
      }}
    >
      <Row className="text-center mb-5">
        <h2 style={{ color: "#333", fontWeight: "bold", fontSize: "2.2rem" }}>
          Contact Us
        </h2>
        <p style={{ color: "#555", fontSize: "1.1rem" }}>
          We'd love to hear from you! 🍨
        </p>
      </Row>

      <Row className="justify-content-center align-items-stretch">
        {/* Google Map - Left Side */}
        <Col md={5} sm={12} className="mb-4 d-flex">
          <Card className="shadow-lg rounded-4 flex-fill">
            <Card.Body className="p-0">
              <iframe
                title="map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.31601242119!2d76.96404917504235!3d11.011844289144825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8592f18e79d25%3A0x8d623f9e8c0e2d9!2sCoimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1695632451000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  borderRadius: "16px",
                  minHeight: "400px",
                }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </Card.Body>
          </Card>
        </Col>

        {/* Contact Form - Right Side */}
        <Col md={5} sm={12} className="mb-4 d-flex">
          <Card
            className="p-4 shadow-lg rounded-4 flex-fill"
            style={{ backgroundColor: "#fff" }}
          >
            <h4
              className="mb-4 text-center"
              style={{ color: "#ff3385", fontWeight: "bold" }}
            >
              Get in Touch
            </h4>
            <Form className="h-100 d-flex flex-column justify-content-between">
              <div>
                <Form.Group className="mb-3" controlId="formName">
                  <Form.Control type="text" placeholder="Your Name" required />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formEmail">
                  <Form.Control type="email" placeholder="Your Email" required />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formMessage">
                  <Form.Control
                    as="textarea"
                    rows={4}
                    placeholder="Write your message..."
                    required
                  />
                </Form.Group>
              </div>

              <Button
                variant="dark"
                type="submit"
                className="w-100 mt-3"
                style={{
                  fontWeight: "bold",
                  fontSize: "1.1rem",
                  backgroundColor: "#ff3385",
                  border: "none",
                }}
              >
                Send Message
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
    
    <Footer/>
    
    </>
  );
}

export default Contact;
