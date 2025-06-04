// Write a JavaScript function that fetches data from an API and retries the request a specified number of times if it fails.

async function fetchWithRetry(url, options = {}, retries = 3, delayMs = 1000) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data; 
    } catch (error) {
      if (attempt === retries) {
        throw error;
      }
      await new Promise(res => setTimeout(res, delayMs));
    }
  }
}

fetchWithRetry('https://api.example.com/data', {}, 5, 2000)
  .then(data => console.log('Data received:', data))
  .catch(err => console.error('Failed after retries:', err));
