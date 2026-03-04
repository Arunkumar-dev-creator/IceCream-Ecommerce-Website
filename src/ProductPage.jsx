import React from "react";
import { Card, Button, Row, Col, Carousel } from "react-bootstrap";
import NavScrollExample from "./NavScrollExample";
import Footer from "./Footer";

// --- Product Data (JSON format) ---
const productData = {
  mainProduct: {
    id: 1,
    name: "French Vanilla",
    price: 30,
    views: 57,
    images: [
      "https://media.istockphoto.com/id/1326143969/photo/bowl-with-vanilla-ice-cream-balls.jpg?s=612x612&w=0&k=20&c=WxEriNEK7yW7F4AWImLQRrpco-R_bdDYEQoyhigu9fc=",
      "https://www.perrysicecream.com/wp-content/uploads/2024/05/French-Vanilla-Bowl-Final-web-1024x1004.png",
      "https://www.africa-uganda-business-travel-guide.com/images/french-vanilla-ice-cream-recipe-21927177.jpg"
    ],
    description: `French vanilla is a decadent blend of elegance and warmth, capturing the essence of pure indulgence.
    Its creamy texture, kissed with golden egg yolks, creates a silky, custard-like richness.
    Infused with aromatic vanilla beans, it evokes comfort and sophistication.`,
    category: "Vanilla flavor",
    tags: ["Icecream", "Lifestyle", "Trend"]
  },
  relatedProducts: [
    {
      id: 2,
      name: "Spiced Vanilla",
      price: 18,
      views: 20,
      image:
        "https://png.pngtree.com/png-clipart/20240506/original/pngtree-vanilla-beige-vanilla-flavored-ice-cream-with-chocolate-and-sprinkles-png-image_15020510.png"
    },
    {
      id: 3,
      name: "Vanilla Almond Crunch",
      price: 15,
      views: 14,
      image: "https://icebergicecreams.in/cdn/shop/products/Almond_Crunch.png?v=1710499397"
    },
    {
      id: 4,
      name: "Vanilla with Caramel Swirl",
      price: 20,
      views: 10,
      image:
        "https://www.benjerry.com/files/live/sites/systemsite/files/US%20and%20Global%20Assets/Flavors/Product%20Assets/US/Vanilla%20Caramel%20Fudge%20Ice%20Cream/web_Tower_VanillaCaramelFudge_RGB_HR2_60M.png"
    },
    {
      id: 5,
      name: "Vanilla Pistachio",
      price: 14,
      views: 5,
      image:
        "https://png.pngtree.com/png-clipart/20250106/original/pngtree-pistachio-ice-cream-in-a-bowl-png-image_19404877.png"
    }
  ]
};

function ProductPage() {
  return (
<>
    <NavScrollExample/>
    <div className="container mt-4">
      {/* --- Main Product --- */}
      <Row>
        <Col md={6}>
          <Carousel>
            {productData.mainProduct.images.map((img, index) => (
              <Carousel.Item key={index}>
                <img
                  className="d-block w-100"
                  src={img}
                  alt={`Slide ${index}`}
                  height="400px"
                />
              </Carousel.Item>
            ))}
          </Carousel>
        </Col>

        <Col md={6}>
          <h2>{productData.mainProduct.name}</h2>
          <p>⭐⭐⭐⭐⭐ {productData.mainProduct.views} Views</p>
          <h4>${productData.mainProduct.price}.00</h4>

          <div className="mb-3">
            <p>{productData.mainProduct.description}</p>
            <p>
              <b>Category:</b> {productData.mainProduct.category}
            </p>
            <p>
              <b>Tags:</b> {productData.mainProduct.tags.join(", ")}
            </p>
          </div>

          <Button variant="primary" className="me-2">
            Add to Cart
          </Button>
          <Button variant="success">Buy Now</Button>
        </Col>
      </Row>

      {/* --- Related Products --- */}
      <h3 className="mt-5">Related Products</h3>
      <Row>
        {productData.relatedProducts.map((item) => (
          <Col md={3} sm={6} key={item.id} className="mb-4">
            <Card>
              <Card.Img variant="top" src={item.image} height="200px" />
              <Card.Body>
                <Card.Title>{item.name}</Card.Title>
                <Card.Text>⭐ {item.views} Views</Card.Text>
                <Card.Text>${item.price}.00</Card.Text>
                <Button variant="outline-danger" size="sm">
                  View Details
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
    
    <Footer/>
    
    </>
  );
}

export default ProductPage;
