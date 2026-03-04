import { useState, useEffect } from "react";

const useFetch = (url) => {
  const [courses, setCourses] = useState(null);
  const [error, setError] = useState(null);
  useEffect(() => {

    const controller=new AbortController();
    const signal=controller.signal;

    setTimeout(() => {
      fetch(url,{signal})
        .then((response) => {
          if (!response.ok) {
            throw Error("Couldn't retrive data...");
          }
          return response.json();
        })
        .then((data) => setCourses(data))
        .catch((error) => {
          console.log(error.message);
          setError(error.message);
        });
    });
   
    // return()=>{
    //   console.log('Unmounted,CleaningUp');
    //   controller.abort();
    // }
  }, []);

  return [courses, error];
};

export default useFetch;
