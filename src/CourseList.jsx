import { useEffect, useRef, useState } from "react";
import Course from "./Course";
import useFetch from "./useFetch";
import { Card } from "react-bootstrap";
import Navbar from "./NavScrollExample";
import { Link } from "react-router-dom"

function CourseList() {
  const [courses, error] = useFetch("http://localhost:3000/post");

  function handleDelete(id) {
    const newCourses = courses.filter((course) => course.id != id);
    setCourses(newCourses);
  }

  // courses.sort((x,y)=>y.rating-x.rating)
  if (!courses) {
    return (
      <>
        {!error && <p>Loading..</p>}
        {error && <p>{error}</p>}
        <Link to="/">Homepage</Link>
      </>
    );
  }
  //const vmcourse = courses.filter((course)=>course.price>200)
  const coursesList = courses.map((course) => (
    <Course
      key={course.id}
      name={course.name}
      price={course.price}
      image={course.image}
      rating={course.rating}
      text={course.text}
      dlete={handleDelete}
      id={course.id}
    />
  ));
  return (
    <>
      <div className="container">
        <div className="row mb-4">
          <center className="h2">Our Delicious Flavors</center>
          <center>
            Explore the variety of ice cream flavors that Mario's Ice Cream has
            to offer. Each one crafted to bring you pure joy in every scoop!
          </center>
          {coursesList}
        </div>
      </div>
    </>
  );
}
export default CourseList;
