import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import NavScrollExample from "./NavScrollExample";
import Footer from "./Footer";
function Aboutus() {
  return (<>
    <NavScrollExample/>
    <Container className="py-5" style={{ backgroundColor: "#fff5f7" }}>
      {/* Hero Section */}
      <Row className="mb-5 align-items-center">
        <Col md={6}>
          <h1 style={{ color: "#d63384", fontWeight: "bold" }}>Welcome to Mario's Ice Cream</h1>
          <p style={{ fontSize: "1.1rem", color: "#555" }}>
            At Mario's, we believe in creating smiles, one scoop at a time. Our ice creams are made from
            the freshest ingredients, crafted with love, and delivered with a smile. Discover the joy of
            authentic flavors that transport you to a world of creamy delight!
          </p>
          <Button variant="danger">Explore Our Flavors</Button>
        </Col>
        <Col md={6}>
          <img
            src="https://images.squarespace-cdn.com/content/v1/573bb52720c6479144d88f50/1503381443295-HJKIL0SHC78LRTE4D1SB/VanillaBeanFruit+%281%29.jpeg?format=2500w"
            alt="ice cream hero"
            style={{ width: "100%", borderRadius: "16px", boxShadow: "0px 4px 12px rgba(0,0,0,0.2)" }}
          />
        </Col>
      </Row>

      {/* Our Story Section */}
      <Row className="mb-5">
        <Col>
          <h2 style={{ color: "#d63384", fontWeight: "bold", marginBottom: "20px" }}>Our Story</h2>
          <p style={{ fontSize: "1rem", color: "#555" }}>
            Mario's started as a small family-owned ice cream shop with a passion for quality and a dream
            to spread happiness. Over the years, we've perfected our recipes, blending traditional
            techniques with modern flavors. Our commitment is to bring you ice cream that’s not only
            delicious but also a wholesome experience.
            <p>Over the years, Mario’s Ice Cream has become more than just a shop—it’s a community hub where families gather, friends celebrate, and memories are made. Our dedication to using only the freshest, locally-sourced ingredients ensures that every cone and cup delivers the rich, creamy taste that our customers have come to expect. Innovation meets tradition here; seasonal specials, limited-edition creations, and artisanal techniques keep our menu exciting while honoring the heritage of classic Italian gelato.</p>
            <p>But what truly sets us apart is the love and passion poured into every batch. From our friendly staff who greet you with a smile to the meticulous process behind every scoop, Mario’s Ice Cream embodies the belief that happiness is homemade. Whether it’s a first taste or a long-time favorite, every visit is an experience—a celebration of flavor, creativity, and the simple joy of ice cream.</p>
          </p>
        </Col>
      </Row>

      {/* Our Flavors Section */}
      <Row className="mb-5">
        <Col>
          <h2 style={{ color: "#d63384", fontWeight: "bold", marginBottom: "20px" }}>Scoops of Joy – Our Signature Flavors</h2>
          <Row>
            <Col md={4} sm={6} className="mb-4">
              <Card className="shadow-sm">
                <Card.Img height={330}
                  variant="top"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSn0S9B_WUGqoN01Uj0PHYI2mNlzxYFVAYkuw&s"
                />
                <Card.Body>
                  <Card.Title>Classic Vanilla</Card.Title>
                  <Card.Text>
                    Smooth, creamy, and timeless. A favorite for all ages, perfect on its own or with toppings.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} sm={6} className="mb-4">
              <Card className="shadow-sm">
                <Card.Img  height={330}
                  variant="top"
                  src="https://vaya.in/recipes/wp-content/uploads/2018/12/Chocolate-Ice-Cream.jpg"
                />
                <Card.Body>
                  <Card.Title>Rich Chocolate</Card.Title>
                  <Card.Text>
                    Decadent chocolate made from the finest cocoa beans. Indulgence in every bite!
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} sm={6} className="mb-4">
              <Card className="shadow-sm">
                <Card.Img  height={330}
                  variant="top"
                  src="https://s3.amazonaws.com/grocery-project/recipe_images/ultimate-strawberry-bliss-ice-cream-2706223-3.jpeg"
                />
                <Card.Body>
                  <Card.Title>Strawberry Bliss</Card.Title>
                  <Card.Text>
                    Fresh strawberries blended with creamy ice cream to create a fruity delight.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>

      {/* Why Choose Us Section */}
      <Row className="mb-5">
        <Col>
          <h2 style={{ color: "#d63384", fontWeight: "bold", marginBottom: "20px" }}>Why Choose Us?</h2>
          <Row>
            <Col md={3} sm={6} className="mb-3">
              <Card className="text-center shadow-sm p-3">
                <h3 style={{ color: "#ff3385" }}>100+</h3>
                <p>Flavors</p>
              </Card>
            </Col>
            <Col md={3} sm={6} className="mb-3">
              <Card className="text-center shadow-sm p-3">
                <h3 style={{ color: "#ff3385" }}>50k+</h3>
                <p>Happy Customers</p>
              </Card>
            </Col>
            <Col md={3} sm={6} className="mb-3">
              <Card className="text-center shadow-sm p-3">
                <h3 style={{ color: "#ff3385" }}>10+</h3>
                <p>Years of Experience</p>
              </Card>
            </Col>
            <Col md={3} sm={6} className="mb-3">
              <Card className="text-center shadow-sm p-3">
                <h3 style={{ color: "#ff3385" }}>5*</h3>
                <p>Rating</p>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>

      
    </Container>
    <Footer/>
    </>
  );
}

export default Aboutus;
