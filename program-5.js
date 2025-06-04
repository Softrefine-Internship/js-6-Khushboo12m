// Write a JavaScript function that fetches data from multiple APIs concurrently and returns a combined result using Promises and 'Promise.all()'.

function fetchMultipleAPIs(apiUrls) {
  const fetchPromises = apiUrls.map(url =>
    fetch(url)
      .then(response => {
        if (!response.ok) {
          throw new Error(`Failed to fetch ${url}: ${response.statusText}`);
        }
        return response.json();
      })
  );

  return Promise.all(fetchPromises);
}

const apis = [
  "https://jsonplaceholder.typicode.com/posts/1",
  "https://jsonplaceholder.typicode.com/users/1",
  "https://jsonplaceholder.typicode.com/todos/1"
];

fetchMultipleAPIs(apis)
  .then(results => {
    console.log("Combined Results:", results);
  })
  .catch(error => {
    console.error("Error fetching APIs:", error);
  });
