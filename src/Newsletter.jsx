import React from "react";
import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";

function Newsletter() {

  function handleSubscribe(event) {
    event.preventDefault();
    const email = event.target.elements.email.value;
    if (email) {
      alert("Thank you for subscribing with: " + email);
      event.target.reset();
    } else {
      alert("Please enter a valid email address!");
    }
  }

  return (
    <Container className="my-5">
      <Row className="justify-content-center text-center">
        <Col md={8}>
          <h2 className="mb-3">📧 Subscribe to Our Newsletter</h2>
          <p className="mb-4">Get the latest updates, offers, and new flavors delivered to your inbox!</p>
          <Form onSubmit={handleSubscribe}>
            <InputGroup>
              <Form.Control
                type="email"
                placeholder="Enter your email"
                name="email"
                required
              />
              <Button type="submit" variant="primary">
                Subscribe
              </Button>
            </InputGroup>
          </Form>
        </Col>
      </Row>
    </Container>
  );
}

export default Newsletter;
