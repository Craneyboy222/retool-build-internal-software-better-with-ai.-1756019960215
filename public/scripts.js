/* JavaScript */

// Initialize application
window.onload = function() {
  console.log('Application loaded');
  setupEventListeners();
};

function setupEventListeners() {
  document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', handleButtonClick);
  });
}

function handleButtonClick(event) {
  console.log(`Button clicked: ${event.target.textContent}`);
  // Further handling logic
}

// Error handling
window.onerror = function(message, source, lineno, colno, error) {
  console.error(`Error occurred: ${message} at ${source}:${lineno}:${colno}`);
  // Send logs to server for monitoring
  fetch('/api/logs', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: message,
      source: source,
      lineno: lineno,
      colno: colno,
      error: error.toString(),
      timestamp: new Date().toISOString()
    })
  });
};