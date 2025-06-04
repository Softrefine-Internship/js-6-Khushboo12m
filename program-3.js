//  Write a JavaScript function that takes an array of URLs and downloads the contents of each URL in parallel using Promises.
function fetchAllIndividually(urls) {
  const results = [];
  const errors = [];
  let completedCount = 0;

  urls.forEach((url, index) => {
    fetch(url)
      .then(response => {
        if (!response.ok) {
          throw new Error(`Failed to fetch ${url}: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        results[index] = data;
      })
      .catch(error => {
        errors[index] = error;
        results[index] = null; 
      })
      .finally(() => {
        completedCount++;
        if (completedCount === urls.length) {
          if (errors.length > 0) {
            console.log("Some requests failed:", errors);
          }
          console.log("Successful results:", results);
        }
      });
  });
}


const urls = [
  'https://jsonplaceholder.typicode.com/posts/1',
  'https://jsonplaceholder.typicode.com/users/2',
  'https://jsonplaceholder.typicode.com/todos/3'
];

fetchAllIndividually(urls);

