import { useState } from "react";
import styles from "./Course.module.css";
import { Card, Button } from "react-bootstrap";

function Course(props) {
  const [purchased, setPurchased] = useState(false);
  const [discount, setDiscount] = useState(props.price);

  function BuyCourse(amt) {
    console.log(props.name, "purchased", discount, "%discount");
    setPurchased(true);
    setDiscount(discount - amt);
  }

  return (
    <div className="col-sm-12 col-md-6 col-lg-4 col-xl-3 col-xxl-2">
      <Card
        style={{
          width: "100%",
          height: "450px",
          marginTop: "20px",
          backgroundColor: "whitesmoke",
        }}
      >
        <div className={styles.card1}>
          <Card.Img variant="top" src={props.image} />

          <Card.Body>
            <Card.Title>{props.name}</Card.Title>

            <Card.Text>{props.rating} Rating</Card.Text>

            <Card.Text className="text-danger fw-bold">
              {props.price}₹
            </Card.Text>

            <Card.Text>{props.text}</Card.Text>

            <div className="d-flex justify-content-between align-items-center mt-3">
              <Button
                variant="danger"
                size="sm"
                className={styles.btns}
              >
                Add to cart
              </Button>

              <Button
                variant="outline-success"
                size="sm"
              >
                View
              </Button>
            </div>
          </Card.Body>
        </div>
      </Card>
    </div>
  );
}

export default Course;