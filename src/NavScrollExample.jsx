import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { FiBell } from "react-icons/fi";
import { useState } from 'react';
import { Badge } from "react-bootstrap";
import { Link } from 'react-router-dom';
function NavScrollExample() {
   const [notifications, setNotifications] = useState();
  return (
    
    <Navbar expand="lg" className="bg-body-tertiary  ">
      <Container fluid>
        <img src="https://img.freepik.com/premium-vector/ice-cream-icon-template-with-transparent-background_929446-81.jpg?w=360" style={{borderRadius:100}} alt="" width={50} height={50}/>
        
        <Navbar.Brand href="#" style={{fontSize:23,fontWeight:'bold',fontfamily:'Poppins'}}>Mario's</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >

           <div style={{marginTop:8}}>
            <Link  to="/" className='mt-5' style={{ textDecoration: "none",color:'gray', marginRight:10,}}>Home</Link>
            <Link to="/Aboutus" style={{ textDecoration: "none",color:'gray',marginRight:10 }}>About</Link>
             <Link to="/Contact" style={{ textDecoration: "none" ,color:'gray',marginRight:10}}>Contact</Link></div>
            <NavDropdown title="Flavors" id="navbarScrollingDropdown">
              <NavDropdown.Item href="#action3">Venilla</NavDropdown.Item>
         
              <NavDropdown.Item href="#action4">
                Strawberry
              </NavDropdown.Item>
              
              <NavDropdown.Item href="#action5"><Link to="/Contact">Chocolate</Link></NavDropdown.Item>
              <NavDropdown.Item href="#action6">Mango</NavDropdown.Item>

              <NavDropdown.Item href="#action7">Pistachio</NavDropdown.Item>


              <NavDropdown.Item href="#action8">Cookies & Cream</NavDropdown.Item>
              <NavDropdown.Item href="#action9">Mint Chocolate Chip</NavDropdown.Item>
            </NavDropdown>

          
            
            
          </Nav>  

            <Link className="btn btn-outline-danger btn-sm text-decoration-none" to='/CreateAccount'>Create Account</Link>


            <Link className="btn btn-success btn-sm text-decoration-none ms-4 me-3" to='/Login'>Login</Link>
             
            <Nav.Link href="#" className="position-relative" style={{marginRight:"20px"}}>
              <FiBell size={24} />
              {notifications > 0 && (
                <Badge
                  bg="danger"
                  pill
                  className="position-absolute top-0 start-100 translate-middle"
                >
                  {notifications}
                </Badge>
              )}
            </Nav.Link>
        
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavScrollExample;