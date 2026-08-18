const track = document.getElementById("sliderTrack") as HTMLElement;
const leftBtn = document.getElementById("left") as HTMLButtonElement;
const rightBtn = document.getElementById("right") as HTMLButtonElement;
const sliderContainer = document.querySelector(".slider-container") as HTMLElement;
const images: string[] = [
    "https://www.thesprucepets.com/thmb/yH_dVf9ehigKYxqsvP5IHKviUKQ=/724x0/filters:no_upscale():strip_icc()/GettyImages-1313232209-e412c4dc9411489f8197c9c0067c94ed.jpg",

    "https://supertails.com/cdn/shop/articles/maltese-portrait-1693630193690_da8f3d59-cb4b-4c3b-834d-25e31730fcdd.jpg?v=1726151586",

    "https://cdn.shopify.com/s/files/1/0821/4934/3541/files/Indian_Spitz_Dog.png?v=1777272258",

    "https://cdn.shopify.com/s/files/1/0821/4934/3541/files/Pomeranian_Dog.png?v=1777272259",

    "https://www.belleforestanimalhospital.com/files/ShihTzu-original.jpeg"
];

let currentIndex: number = 0;

function loadImages(): void {

    track.innerHTML = "";

    images.forEach((url: string, index: number) => {

        const img = document.createElement("img");

        img.src = url;
        img.alt = `Slide ${index + 1}`;

        track.appendChild(img);
    });
}

function updateSlider(): void {

    const slideWidth = sliderContainer.clientWidth;

    track.style.transform =
        `translateX(-${currentIndex * slideWidth}px)`;
}

rightBtn.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    updateSlider();
});

leftBtn.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    updateSlider();
});

loadImages();

window.addEventListener("resize", updateSlider);