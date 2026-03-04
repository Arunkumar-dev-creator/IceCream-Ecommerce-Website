import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 pb-4">
      <Container>
        <Row className="text-center text-md-start">
          {/* Store Info */}
          <Col md={3} lg={3} xl={3} className="mb-4">
            <h5 className="text-uppercase fw-bold text-warning">Mario's</h5>
            <p>
              Fresh, creamy, and delightful ice creams made with love.
              Taste happiness in every scoop at Mario’s Ice Cream Store.
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={2} lg={2} xl={2} className="mb-4">
            <h5 className="text-uppercase fw-bold text-warning">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-light text-decoration-none">Home</a></li>
              <li><a href="#" className="text-light text-decoration-none">Menu</a></li>
              <li><a href="#" className="text-light text-decoration-none">About Us</a></li>
              <li><a href="#" className="text-light text-decoration-none">Contact</a></li>
            </ul>
          </Col>

          {/* Contact */}
          <Col md={4} lg={3} xl={3} className="mb-4">
            <h5 className="text-uppercase fw-bold text-warning">Contact</h5>
            <p><i className="fas fa-home me-2"></i> 123 Main Street, Coimbatore</p>
            <p><i className="fas fa-envelope me-2"></i> info@marios.com</p>
            <p><i className="fas fa-phone me-2"></i> +91 98765 43210</p>
          </Col>

          {/* Social Media */}
          <Col md={3} lg={3} xl={3} className="mb-4">
            <h5 className="text-uppercase fw-bold text-warning">Follow Us</h5>
            <div className="d-flex justify-content-center justify-content-md-start">
              <a href="#" className="btn btn-outline-light btn-sm me-2"><FaFacebookF /></a>
              <a href="#" className="btn btn-outline-light btn-sm me-2"><FaInstagram /></a>
              <a href="#" className="btn btn-outline-light btn-sm me-2"><FaTwitter /></a>
              <a href="#" className="btn btn-outline-light btn-sm"><FaYoutube /></a>
            </div>
          </Col>
        </Row>

        <hr className="mb-3 border-light" />

        {/* Copyright */}
        <Row>
          <Col className="text-center">
            <p className="mb-0">
              © 2025 <strong>Mario's Ice Cream</strong> | All Rights Reserved
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
