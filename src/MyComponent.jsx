import React from "react";
import { useEffect } from "react";
import { useState } from "react";
function MyComponent() {
  const [count, setCount] = useState(0);

  const [apiData, setApiData] = useState(null);
  const [isFetching, setIsFetching] = useState(true);

  useEffect(() => {
    console.log("Component mounted successfully.");
  }, []);

  useEffect(() => {
    console.log("Component rendered.");
  });

  useEffect(() => {
    console.log(`The count is now: ${count}`);

    document.title = `Count: ${count}`;
  }, [count]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      console.log("Interval running every 1 second.");
    }, 1000);

    return () => {
      console.log("Cleaning up.");
      clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    fetch("API_URL")
      .then((response) => response.json())
      .then((data) => {
        setApiData(data);
        setIsFetching(false);
      })
      .catch((error) => {
        console.error(error);
        setIsFetching(false);
      });
  }, []);

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <div>
        {isFetching ? (
          <p>Loading...</p>
        ) : (
          <pre>{JSON.stringify(apiData, null, 2)}</pre>
        )}
      </div>
    </div>
  );
}
export default MyComponent
