// ----- 1. Menu button on phones -----
var menuButton = document.getElementById("menuButton");
var nav = document.getElementById("nav");

menuButton.onclick = function () {
  // Add the word "show" if it is not there, remove it if it is
  nav.classList.toggle("show");
};


// ----- 2. Places dropdown list -----
var placesButton = document.getElementById("placesButton");
var placesList = document.getElementById("placesList");

// Click on "Places" to open or close the list
placesButton.onclick = function () {
  placesList.classList.toggle("show");
};

// Click anywhere else on the page to close the list
document.onclick = function (event) {
  if (event.target !== placesButton) {
    placesList.classList.remove("show");
  }
};


// ----- 3. Travel guide: choose a place from the dropdown -----
var placeSelect = document.getElementById("placeSelect");

// This part runs only on the Travel guide page
if (placeSelect !== null) {

  // Hide all places, then show only the chosen one
  function showPlace(name) {
    document.getElementById("bali").style.display = "none";
    document.getElementById("ooty").style.display = "none";
    document.getElementById("coorg").style.display = "none";

    document.getElementById(name).style.display = "block";
    placeSelect.value = name;
  }

  // When the person picks a place, show it
  placeSelect.onchange = function () {
    showPlace(placeSelect.value);
  };

  // When the page opens, show Bali first
  // (or the place in the link, like guide.html#ooty)
  var fromLink = location.hash.replace("#", "");

  if (fromLink === "ooty" || fromLink === "coorg") {
    showPlace(fromLink);
  } else {
    showPlace("bali");
  }
}