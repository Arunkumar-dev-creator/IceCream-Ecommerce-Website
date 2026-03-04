import Carousel from 'react-bootstrap/Carousel';


function Caro() {
  return (
    <Carousel className='container'>
      <Carousel.Item>
        <img  src=" https://png.pngtree.com/background/20230528/original/pngtree-ice-cream-cones-with-fruit-and-other-toppings-picture-image_2783021.jpg" alt="" style={{width:"100%",height:300}} />
        <Carousel.Caption>
          <h3>Venilla Flavors</h3>
          <p>"Rich and creamy vanilla ice cream, made with real vanilla beans for that smooth, timeless flavor."</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
          <img  src="https://images6.alphacoders.com/132/1323076.png" alt="" style={{width:"100%",height:300}}/>
        <Carousel.Caption>
          <h3>Chocolate Flavors</h3>
          <p>"Indulge in our rich and creamy chocolate ice cream, made with real cocoa for the ultimate chocolatey delight."</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img  src="https://w0.peakpx.com/wallpaper/604/739/HD-wallpaper-melting-ice-cream-chocolate-strawberry-cone-milk.jpg" alt="" style={{width:"100%",height:300}}/>
        <Carousel.Caption>
          <h3>Strawberry</h3>
          <p>
            "Sweet, creamy, and bursting with real strawberry flavor in every bite."
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default Caro;