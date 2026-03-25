const pics = document.getElementById("pics");
const favorites = document.getElementById("favorites");
const actionsList = document.getElementById("actions");
const message = document.getElementById("message");
const counter = document.getElementById("counter");


const images = document.querySelectorAll("#pics img");

const totalImages = images.length;

let selectedCount = 0;

images.forEach(function (img, index) {
    img.dataset.order = index;
    img.dataset.selected = "false";
    img.title = img.alt; 
});

updateCounter();


images.forEach(function (img) {
    img.addEventListener("click", handleImageClick);
});

function handleImageClick() {
    const img = this;


    if (img.parentElement.id === "pics") {
        moveToFavorites(img);
    }
    
    else if (img.parentElement.id === "favorites") {
        revertToMainList(img);
    }
}


function moveToFavorites(img) {
    if (img.dataset.selected === "true") {
        return;
    }
    favorites.appendChild(img);

    img.dataset.selected = "true";

    img.classList.add("selected");

    selectedCount++;

    addAction(`Moved ${img.getAttribute("src")} to favorites`);

    const imageNumber = Number(img.dataset.order) + 1;
    message.textContent = `Image ${imageNumber} selected as favorite number ${selectedCount}`;

    if (selectedCount === totalImages) {
        message.textContent = "All images have been selected!";
    }

    updateCounter();
}

function revertToMainList(img) {
    img.dataset.selected = "false";

    
    img.classList.remove("selected");

    selectedCount--;

    addAction(`Reverted ${img.getAttribute("src")} back to the main list`);

    insertBackInOrder(img);

    message.textContent = "Image reverted back to the main list.";

    updateCounter();
}

function insertBackInOrder(img) {
    const mainImages = pics.querySelectorAll("img");
    let inserted = false;

    for (let i = 0; i < mainImages.length; i++) {
        if (Number(img.dataset.order) < Number(mainImages[i].dataset.order)) {
            pics.insertBefore(img, mainImages[i]);
            inserted = true;
            break;
        }
    }

    if (!inserted) {
        pics.appendChild(img);
    }
}

function addAction(text) {
    const li = document.createElement("li");
    li.textContent = text;
    actionsList.appendChild(li);
}

function updateCounter() {
    const remaining = totalImages - selectedCount;
    counter.textContent = `Remaining images to select: ${remaining}`;
}