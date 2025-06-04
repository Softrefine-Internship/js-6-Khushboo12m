// Write a JavaScript function that takes a callback and invokes it after a delay of 2 second.

function callAfterDelay(callback) {
  setTimeout(callback, 2000); 
}

callAfterDelay(function() {
  console.log("Callback invoked after 2 seconds");
});