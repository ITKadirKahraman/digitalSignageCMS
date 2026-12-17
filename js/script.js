function init() {
    renderScreen1();
}

function init2() {
    renderScreen2();
}

function init3() {
    renderScreen3();
}

function renderScreen1() {
    getPizza(menu.pizza);
    getPizzabroetchen(menu.pizzabroetchen);
    getPizzastange(menu.pizzastange);
    getUeberbackene(menu.ueberbackene);
    renderPizzaSectionImages();
}

function renderScreen2() {
    getDoener(menu.doener);
    getTurkish(menu.tuerkisch);
    getBurger(menu.burger);
    getChicken(menu.chicken);
    getWurst(menu.wurst);
    getSchnitzel(menu.schnitzel);
    renderBeefSectionImages();
}

function renderScreen3() {
    getFalafel(menu.falafel);
    getVegetarisch(menu.vegetarisch);
    getSalate(menu.salate);
    getDrinks(menu.getraenke);
    getSaucen(menu.saucen);
    getAllergene(menu.allergene);
    renderOtherSectionImages();
}

function renderPizzaSectionImages() {
    let container = document.getElementById("images");
    let content = `<section class="pizzaImages">`;
    for (let imagesIndex = 0; imagesIndex < images.pizzaSection.length; imagesIndex++) {
        content += getPizzaImages(images.pizzaSection[imagesIndex]);
    }
    content += `</section>`;
    container.innerHTML = content;
}

function renderBeefSectionImages() {
    let container = document.getElementById("beefImages");
    let content = `<section class="otherImages">`;
    for (let imagesIndex = 0; imagesIndex < images.beefSection.length; imagesIndex++) {
        content += getBeefImages(images.beefSection[imagesIndex]);
    }
    content += `</section>`;
    container.innerHTML = content;
}

function renderOtherSectionImages() {
    let container = document.getElementById("otherImages");
    let content = `<section class="otherImages">`;
    for (let imagesIndex = 0; imagesIndex < images.otherSection.length; imagesIndex++) {
        content += getOtherImages(images.otherSection[imagesIndex]);
    }
    content += `</section>`;
    container.innerHTML = content;
}

const canvas = document.getElementById('keepAwakeCanvas');
const ctx = canvas.getContext('2d');
const video = document.getElementById('keepAwakeVideo');

// Zeichnet minimal abwechselnde Pixel, damit der Video-Stream aktiv bleibt
let toggle = false;
setInterval(() => {
    ctx.fillStyle = toggle ? '#000000' : '#010101';
    ctx.fillRect(0, 0, 2, 2);
    toggle = !toggle;
}, 1000);

// Verbindet den Canvas-Stream als echtes Video
video.srcObject = canvas.captureStream(1);
video.play().catch(() => {
    // Falls Silk einen ersten Klick verlangt, startet es beim ersten Tastendruck
    document.addEventListener('click', () => video.play(), { once: true });
});