import { useState, useEffect } from "react";

const useFetch = (url) => {
  const [courses, setCourses] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(url, {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Couldn't retrieve data...");
        }

        return response.json();
      })
      .then((data) => {
        // post.json structure: { post: [...] }
        setCourses(data.post);
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          console.log(error.message);
          setError(error.message);
        }
      });

    return () => {
      controller.abort();
    };
  }, [url]);

  return [courses, error];
};

export default useFetch;