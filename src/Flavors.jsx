import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

const flavorsData = [
  {
    id: 1,
    name: "Classic Vanilla",
    description: "Smooth, creamy, and timeless. Perfect on its own or with toppings.",
    image: "https://images.unsplash.com/photo-1599785209793-94fc0587b77c",
    price: 150,
  },
  {
    id: 2,
    name: "Rich Chocolate",
    description: "Decadent chocolate made from the finest cocoa beans.",
    image: "https://images.unsplash.com/photo-1599785209793-8b5f0587c77c",
    price: 180,
  },
  {
    id: 3,
    name: "Strawberry Bliss",
    description: "Fresh strawberries blended with creamy ice cream.",
    image: "https://images.unsplash.com/photo-1599785209793-7f5f0587d77c",
    price: 160,
  },
  {
    id: 4,
    name: "Mango Mania",
    description: "Sweet mango flavor with tropical delight.",
    image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f",
    price: 170,
  },
  {
    id: 5,
    name: "Pistachio Dream",
    description: "Rich pistachio flavor, creamy and nutty.",
    image: "https://images.unsplash.com/photo-1617196035506-1d9b2c345eb2",
    price: 190,
  },
];

function Flavors() {
  return (
    <Container className="py-5" style={{ backgroundColor: "#fff5f7" }}>
      {/* Hero / Title */}
      <Row className="mb-5 text-center">
        <Col>
          <h1 style={{ color: "#d63384", fontWeight: "bold" }}>Our Delicious Flavors</h1>
          <p style={{ color: "#555", fontSize: "1.1rem" }}>
            Explore the variety of ice cream flavors that Mario's Ice Cream has to offer. 
            Each one crafted to bring you pure joy in every scoop!
          </p>
        </Col>
      </Row>

      {/* Flavor Cards */}
      <Row>
        {flavorsData.map((flavor) => (
          <Col md={4} sm={6} key={flavor.id} className="mb-4">
            <Card className="shadow-sm h-100">
              <Card.Img
                variant="top"
                src={flavor.image}
                style={{ height: "250px", objectFit: "cover" }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title style={{ color: "#d63384", fontWeight: "bold" }}>
                  {flavor.name}
                </Card.Title>
                <Card.Text style={{ color: "#555", flexGrow: 1 }}>
                  {flavor.description}
                </Card.Text>
                <div className="d-flex justify-content-between align-items-center">
                  <h1 style={{ color: "#ff3385" }}>₹{flavor.price}</h1>
                  <Button style={{ backgroundColor: "#d63384", border: "none" }}>Add to Cart</Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Flavors;
