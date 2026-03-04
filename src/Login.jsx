import { useState } from "react";
import { Form, Button, Container, Row, Col, Card, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";
import Counter from "../Counter";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import NavScrollExample from "./NavScrollExample";


function Login() {
  const [pwd1, setPwd1] = useState("");
  const [pwd2, setPwd2] = useState("");
  const [same, setSame] = useState(true);
  const [email, setEmail] = useState("");
  const [agree, setAgree] = useState(false);
  const navigate = useNavigate();

  function pwd1Change(event) {
    setPwd1(event.target.value);
    if (pwd2 !== "") setSame(event.target.value === pwd2);
  }

  function pwd2Change(event) {
    setPwd2(event.target.value);
    setSame(pwd1 === event.target.value);
  }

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
    
    alert(" Login Successfully!");
    navigate("/");
    
  };

  return (
    <>
    
      <Container   className="pt-5" style={{ background: "linear-gradient(to bottom,  #d5d1cfff)",display: "flex",
          alignItems: "center",
          justifyContent: "center" ,padding:"58px" }}>
        <Row className="justify-content-center w-100 ">
          <Col md={6}   >
            <Card className="shadow p-4" style={{ backgroundColor: "#f8f9fa" }}>
              <Card.Body>
                <h3 className="text-center mb-4">Login Your Account</h3>
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3" controlId="formEmail">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="Enter email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formPassword1">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Password"
                      value={pwd1}
                      onChange={pwd1Change}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formPassword2">
                    <Form.Label>Re-enter Password</Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Re-enter Password"
                      value={pwd2}
                      onChange={pwd2Change}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3" controlId="formAgree">
                    <Form.Check
                      type="checkbox"
                      label="I Agree"
                      checked={agree}
                      onChange={(e) => setAgree(e.target.checked)}
                    />
                  </Form.Group>

                  {!same && <Alert variant="danger">Passwords do not match!</Alert>}

                  <Button variant="primary" type="submit" className="w-100">
                    Login
                  </Button>
                </Form>

                
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Login;
