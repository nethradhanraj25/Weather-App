const searchForm = document.querySelector('.search-form');
// Stop the page reloading on submit. Real weather data comes later.
searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
});
