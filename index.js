var sidenav = document.getElementById("sidenav");
var menuicon = document.getElementById("menuicon");
var closeSidenav = document.getElementById("close-sidenav");

menuicon.addEventListener("click", function () {
    sidenav.style.right = "0%";
});

// ADD THESE LINES AT THE END:
closeSidenav.addEventListener("click", function () {
    sidenav.style.right = "-50%"; // Adjust percentage to match your CSS sidenav width
})


