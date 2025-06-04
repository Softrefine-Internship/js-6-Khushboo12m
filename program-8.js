// Write a JavaScript function that fetches data from an API and cancels the request if it takes longer than a specified time.
function fetchWithTimeout(url, timeout = 5000) {
  const fetchPromise = fetch(url).then(response => {
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json();
  });

  const timeoutPromise = new Promise((_, reject) =>
    setTimeout(() => reject(new Error('Request timed out')), timeout)
  );

  return Promise.race([fetchPromise, timeoutPromise]);
}
	
fetchWithTimeout('https://jsonplaceholder.typicode.com/todos/1', 3000)
  .then(data => console.log('Data:', data))
  .catch(error => console.error('Error:', error.message));
