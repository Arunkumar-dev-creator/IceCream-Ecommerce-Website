import { useState } from "react";
import { Form, Button, Container, Row, Col, Card, Alert } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import Counter from "../Counter";

function CreateAccount() {
  const [email, setEmail] = useState("");
  const [pwd1, setPwd1] = useState("");
  const [pwd2, setPwd2] = useState("");
  const [same, setSame] = useState(true);
  const [agree, setAgree] = useState(false);

  const navigate = useNavigate();

  const handlePwd1Change = (e) => {
    setPwd1(e.target.value);
    if (pwd2 !== "") setSame(e.target.value === pwd2);
  };

  const handlePwd2Change = (e) => {
    setPwd2(e.target.value);
    setSame(pwd1 === e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !pwd1 || !pwd2) {
      alert("Please fill all fields!");
      return;
    }
    if (!same) {
      alert("Passwords do not match!");
      return;
    }
    if (!agree) {
      alert("You must agree to continue!");
      return;
    }

    alert("Account created successfully! 🍦");
    navigate("/"); 
  };

  return (
    <>
      
      <Container
      
        style={{
          minHeight: "100vh",
          background: "linear-gradient(to bottom, #d5d1cfff)", 
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "5px 1px",
        }}
      >
        <Row className="justify-content-center w-100">
          <Col xs={11} sm={8} md={6} lg={5}>
            <Card className="shadow p-4" style={{ borderRadius: "5px", backgroundColor: "#f8f9fa" }}>
              <Card.Body>
                <h3 className="text-center mb-4" style={{ color: "#0c0106ff" }}>
                  Join the Sweet Club 🍦
                </h3>

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3" controlId="formEmail">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="Enter email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formPassword1">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Password"
                      value={pwd1}
                      onChange={handlePwd1Change}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formPassword2">
                    <Form.Label>Re-enter Password</Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Re-enter Password"
                      value={pwd2}
                      onChange={handlePwd2Change}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formAgree">
                    <Form.Check
                      type="checkbox"
                      label="I Agree to terms & conditions"
                      checked={agree}
                      onChange={(e) => setAgree(e.target.checked)}
                    />
                  </Form.Group>

                  {!same && <Alert variant="danger">Passwords do not match!</Alert>}

                  <Button variant="outline-danger" type="submit" className="w-100 btn-sm">
                    Create Account
                  </Button>
                </Form>

                <div className="mt-3 text-center">
                  <Link
                    to="/Login"
                    className="btn btn-outline-primary btn-sm text-decoration-none"
                  >
                    Already have an account? Login
                  </Link>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default CreateAccount;
