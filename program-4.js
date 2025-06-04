// Write a JavaScript program that implements a function that performs a series of asynchronous operations in sequence using 'async/await'.

// note: here async operations refers to async functions. your task is to write multiple async functions using promises and call them in sequence in a function using async/await

function asyncOperation1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(" Operation 1 complete");
      resolve("Result 1");
    }, 1000); 
  });
}

function asyncOperation2(previousResult) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(" Operation 2 complete (got: " + previousResult + ")");
      resolve("Result 2");
    }, 1500); 
  });
}

function asyncOperation3(previousResult) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(" Operation 3 complete (got: " + previousResult + ")");
      resolve("Result 3");
    }, 1000); 
  });
}

async function runSequentially() {
  try {
    const result1 = await asyncOperation1(); 
    const result2 = await asyncOperation2(result1);
    const result3 = await asyncOperation3(result2); 
    console.log(" All operations completed. Final result:", result3);
  } catch (error) {
    console.error(" Error during execution:", error);
  }
}


runSequentially();