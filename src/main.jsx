import { StrictMode } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { createRoot } from "react-dom/client";
import Login from "./Login";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Home";
import CourseList from "./CourseList";

import Contact from "./contact";
import Aboutus from "./Aboutus";
import NavScrollExample from "./NavScrollExample";
import CreateAccount from "./Createaccount";
import ProductPage from "./ProductPage";
const router = createBrowserRouter([
  {
    path: "/",

    element: <Home />,
  },
  {
    path: "/Login",
    element: <Login />,
  },
  {
    path: "/Course",
    element: <CourseList />,
  },
  {
    path: "/Contact",
    element: <Contact />,
  },
  {
    path: "/Aboutus",
    element: <Aboutus />,
  },
  {
    path: "/CreateAccount",
    element: <CreateAccount />,
  },

  {
    path: "/ProductPage",
    element: <ProductPage />,
  },
]);
 
createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);
