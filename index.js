let image = document.getElementById("image");
let warning = document.getElementById("warning");

image.style.width = "120px";
let width = 120;

function onIncBtn() {
    if (width < 250) {
        width += 10;
        image.style.width = width + "px";
        warning.textContent = "";
    } else {
        warning.textContent = "The image size is too high!";
        warning.style.color = "red";
    }
}

function onDecBtn() {
    if (width > 60) {
        width -= 10;
        image.style.width = width + "px";
        warning.textContent = "";
    } else {
        warning.textContent = "The image size is too low!";
        warning.style.color = "red";
    }
}