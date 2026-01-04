function search() {
  const value = document.querySelector(".search input").value;
  alert("Searching for: " + value);
}
const searchTerms = ["Organic Coffee", "Decaf", "Dark Roast", "Tea", "Menu"];
let index = 0;

setInterval(() => {
  const input = document.getElementById("searchInput");

  // Only update if the user hasn't typed anything
  if (input.value === "") {
    input.placeholder = searchTerms[index];
    index = (index + 1) % searchTerms.length;
  }
}, 3000); // change every 3 seconds

function search() {
  const value = document.getElementById("searchInput").value;
  alert("Searching for: " + value);
}

function shopZenith() {
  alert("Redirecting to Zenith product page...");
  // window.location.href = "https://example.com/zenith";
}

function shopUltra() {
  alert("Redirecting to Ultra Coffee product page...");
  // window.location.href = "https://example.com/ultra";
}