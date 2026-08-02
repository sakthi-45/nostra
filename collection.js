// selecting the cloths checkbox
var clothsCheckbox = document.querySelectorAll(".cloth")
var clothtittle = document.querySelectorAll(".cloth-list")

function filterCloths() {
    var selectedCloths = [];

    for (var i = 0; i < clothsCheckbox.length; i++) {
        if (clothsCheckbox[i].checked) {
            selectedCloths.push(clothsCheckbox[i]);
        }
    }
}
