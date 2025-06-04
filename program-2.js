// Write a JavaScript a function that makes an HTTP GET request and returns a Promise that resolves with the response data.

function fetchData(url) {
  return fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json(); 
    })
    .catch(error => {
      console.error('Fetch error:', error);
      throw error;
    });
}

fetchData('https://randomuser.me/api/')
  .then(data => {
    console.log('Received data:', data);
  })
  .catch(error => {
    console.error('Request failed:', error);
  });
