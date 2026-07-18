// Check if user already agreed
if(localStorage.getItem('tncAccepted') === 'true') {
  window.location.href = 'index.html#main-menu'; // Go straight to Rider/Driver/Admin menu
}

document.getElementById('agreeBtn').addEventListener('click', () => {
  localStorage.setItem('tncAccepted', 'true'); // Remember forever
  window.location.href = 'index.html#main-menu'; // Go to main menu
});