import { createContext } from "react";
import Login from "./Login";
import NavScrollExample from "./NavScrollExample";
import { Button } from "react-bootstrap";
import CourseList from "./CourseList";
import Caro from "./Caro";
export const dataContext = createContext();
import Cardss from "./Cardss";
import Footer from "./Footer";
import About from "./About";
//mport Dis from "./simple-app/src/Dis";
import Newsletter from "./Newsletter";
import Contact from "./contact";
import Aboutus from "./Aboutus";
import Flavors from "./Flavors";
import ProductPage from "./ProductPage";
import ProductDetails from "./ProductPage";

function Home() {
  const data = "Vijay";
  return (
    <>
      <NavScrollExample />
      <Caro />
      <About />
      <CourseList />
      <Newsletter />
      <Footer />
      
    </>
  );
}
export default Home;
