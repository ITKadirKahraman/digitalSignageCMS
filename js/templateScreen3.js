function getFalafel(category) {
    const falafel = document.getElementById("falafel");
    falafel.innerHTML = `
        <section class="otherCategory">
            <div class="header">
                <h1 class="category__title">${category.title}</h1>
            </div>
            <ul class="category__items">
                ${category.items.map(item => `
                    <li class="category__item">
                        <span>${item.name}</span>
                        <div class="category__item__prices">
                            <span>${item.prices[0]}</span>
                        </div>
                    </li>
                `).join("")}
            </ul>
        </section>
    `;
}

function getVegetarisch(category) {
    const vegetarisch = document.getElementById("vegetarisch");
    vegetarisch.innerHTML = `
        <section class="otherCategory">
            <div class="header">
                <h1 class="category__title">${category.title}</h1>
            </div>
            <ul class="category__items">
                ${category.items.map(item => `
                    <li class="category__item">
                        <span>${item.name}</span>
                        <div class="category__item__prices">
                            <span>${item.prices[0]}</span>
                        </div>
                    </li>
                `).join("")}
            </ul>
        </section>
    `;
}

function getSalate(category) {
    const salate = document.getElementById("salate");
    salate.innerHTML = `
        <section class="otherCategory">
            <div class="header">
                <h1 class="category__title">${category.title}</h1>
            </div>
            <ul class="category__items">
                ${category.items.map(item => `
                    <li class="category__item">
                        <span>${item.name}</span>
                        <div class="category__item__prices">
                            <span>${item.prices[0]}</span>
                        </div>
                    </li>
                `).join("")}
            </ul>
        </section>
    `;
}

function getSaucen(category) {
    const saucen = document.getElementById("saucen");
    saucen.innerHTML = `
        <section class="otherCategory">
            <div class="header">
                <h1 class="category__title">${category.title}</h1>
            </div>
            <ul class="category__items">
                ${category.items.map(item => `
                    <li class="category__item">
                        <span>${item.name}</span>
                        <div class="category__item__prices">
                            <span>${item.prices[0]}</span>
                        </div>
                    </li>
                `).join("")}
            </ul>
        </section>
    `;
}

function getDrinks(category) {
    const drinks = document.getElementById("drinks");
    drinks.innerHTML = `
        <section class="otherCategory">
            <div class="header">
                <h1 class="category__title">${category.title}</h1>
            </div>
            <ul class="category__items">
                ${category.items.map(item => `
                    <li class="category__item">
                        <span>${item.name}</span>
                        <div class="category__item__prices">
                            <span>${item.prices[0]}</span>
                        </div>
                    </li>
                `).join("")}
            </ul>
        </section>
    `;
}

function getAllergene(category) {
    const allergene = document.getElementById("allergene");
    allergene.innerHTML = `
        <section class="otherCategory">
            <div class="header">
                <h1 class="category__title">${category.title}</h1>
            </div>
            <span class="category__item_allergen">In unseren Gerichten sind teilweise Zusatzstoffe und Allergene Stoffe (wie z.B. Milch, Senf, Eier, Gluten etc.)
                enthalten. Bei weiteren Fragen zu den Produkten werden Sie sich bitte an unser Personal, welches Ihnen gern behilflich ist.
                Mayonnaise = Salatmayonnaise mit 50% Fett. Die enthaltenen Zusatzstoffe und Allergene bei Komplett - Menüs / Angeboten entnehmen Sie
                bitte der Kennzeichnung der Einzelgerichte.
            </span>
            <ul class="category__items">
                ${category.items.map(item => `
                    <li class="category__item">
                        <span class="category__item_allergen">${item.no}</span>
                        <span class="category__item_allergen">${item.name}</span>
                    </li>
                `).join("")}
            </ul>
            <span class="category__item_allergen">Änderungen, Irrtümer und Tippfehler vorbehalten. Stand 12/2026</span>
        </section>
    `;
}

function getOtherImages(image) {
    return `
        <img
            class="cardImg"
            src="../assets/img/otherSection/${image.image}.png"
            alt="${image.image}"
        >
    `;
}