var menu = {
    pizza: {
        title: "Pizza",
        sizes: ["24 cm", "30 cm"],
        items: [
            {name: "P1 Margherita",ingredients:"", prices: ["7,50€", "9,00€"]},
            {name: "P2 Salami", ingredients:"Salami", prices: ["9,00€", "10,50€"]},
            {name: "P3 Diablo", ingredients:"Salami, Paprika, Chiliöl", prices: ["11,50€", "13,00€"]},
            {name: "P4 Prosciutto", ingredients:"Schinken", prices: ["9,00€", "10,50€"]},
            {name: "P5 Funghi", ingredients:"Champignons", prices: ["9,00€", "10,50€"]},
            {name: "P6 Cipolla", ingredients:"Zwiebeln", prices: ["9,00€", "10,50€"]},
            {name: "P7 Quattro Stagioni", ingredients:"Schinken, Salami, Pilz, Artischocken", prices: ["10,00€", "11,50€"]},
            {name: "P8 Tonno", ingredients:"Thunfisch", prices: ["10,00€", "11,50€"]},
            {name: "P9 Puglese", ingredients:"Kapern, Sardellen", prices: ["10,00€", "11,50€"]},
            {name: "P10 Sardellen", ingredients:"Sardellen", prices: ["9,00€", "10,50€"]},
            {name: "P11 Gamberetti", ingredients:"Garnelen, Knoblauchöl", prices: ["11,00€", "12,50€"]},
            {name: "P12 Frutti di Mare", ingredients:"Meeresfrüchte, Knoblauchöl", prices: ["11,50€", "12,50€"]},
            {name: "P13 Rotat", ingredients:"Salami, Paprika, Champignons", prices: ["11,50€", "12,50€"]},
            {name: "P14 Vulkano", ingredients:"Thunfisch, Paprika, Peperoni", prices: ["11,50€", "12,50€"]},
            {name: "P15 Hawaii", ingredients:"Schinken, Ananas", prices: ["10,00€", "11,50€"]},
            {name: "P16 Bombay", ingredients:"Hähnchenbrustfilet, Ananas", prices: ["10,00€", "11,50€"]},
            {name: "P17 Spinaci", ingredients:"Spinat, Knoblauchöl", prices: ["9,00€", "10,50€"]},
            {name: "P18 Broccoli", ingredients:"Brokkoli, Knoblauchöl", prices: ["9,00€", "10,50€"]},
            {name: "P19 Paprika", ingredients:"Paprika", prices: ["9,00€", "10,50€"]},
            {name: "P20 Vegetaria", ingredients:"Spinat, Broccoli, Paprika, Champ., Knoblauchöl", prices: ["11,50€", "14,00€"]},
            {name: "P21 Italia", ingredients:"Spinat, Zwiebeln, Paprika", prices: ["11,00€", "12,00€"]},
            {name: "P22 Döner", ingredients:"Dönerfleisch, Zwiebeln", prices: ["11,50€", "13,00€"]},
            {name: "P23 Sucuk", ingredients:"Sucuk", prices: ["12,00€", "13,50€"]},
            {name: "P24 Sucuk Diablo", ingredients:"Sucuk, Sauce Hollandaise und Jalapenos", prices: ["14,00€", "15,50€"]},
            {name: "P25 Bodrum", ingredients:"Dönerfleisch, Zwiebeln, Weißkäse, Peperoni", prices: ["12,50€", "13,50€"]},
            {name: "P26 Chef", ingredients:"Dönerfleisch, Zwiebeln, Tzaziki, Hollandaise, Tomaten", prices: ["13,00€", "14,50€"]},
            {name: "P27 Bolognese", ingredients:"Hackfleisch", prices: ["10,50€", "12,00€"]},
            {name: "P28 Calzone ⁵ ¹⁹", ingredients:"Schinken, Salami, Champignons, Oliven", prices: ["","12,00€"]}
        ]
    },
    pizzabroetchen: {
        title: "Pizzabrötchen ⁹ ¹⁴",
        sizes: ["8 Stück"],
        items: [
            {name: "ohne Füllung", ingredients:"", prices: ["5,00€"]},
            {name: "Käse", ingredients:"Käse", prices: ["6,50€"]},
            {name: "Salami", ingredients:"Käse, Salami", prices: ["7,50€"]},
            {name: "Schinken", ingredients:"Käse, Schinken", prices: ["7,50€"]},
            {name: "Spinat", ingredients:"Käse, Spinat", prices: ["7,50€"]},
            {name: "Thunfisch", ingredients:"Käse, Thunfisch", prices: ["7,50€"]},
            {name: "Döner", ingredients:"Käse, Dönerfleisch", prices: ["7,50€"]}
        ]
    },
    pizzastange: {
        title: "Pizzastange",
        sizes: ["8 Stück"],
        items: [
            {name: "Pizzastange", ingredients:"Knoblauchöl, Salz", prices: ["8,50€"]},
        ]
    },
    ueberbackene: {
        title: "Überbackene ⁹ ¹⁴ ¹⁸ ²⁰",
        items: [
            {name: "Lasagne", ingredients:"Käse, Bolognese, Sahne", prices: ["11,50€"]},
            {name: "Makkaroni", ingredients:"Käse, Bolognese, Sahne, Schinken", prices: ["12,00€"]},
            {name: "Spaghetti", ingredients:"Käse, Bolognese, Sahne", prices: ["12,00€"]},
            {name: "Reis", ingredients:"Käse, Bolognese, Sahne", prices: ["10,50€"]},
            {name: "Spaghetti mit Dönerfleisch", ingredients:"Käse, Bolognese, Sahne", prices: ["13,80€"]},
            {name: "Makkaroni m. Dönerfleisch", ingredients:"Käse, Bolognese, Sahne", prices: ["13,80€"]},
            {name: "Dönerfleisch", ingredients:"Käse, Tomatensauce, Dönerfleisch", prices: ["12,80€"]},
        ]
    },
    champignons: {
        title: "Überbackene Champignons 5.stk",
        items: [
            {name: "Champignons", ingredients:"Käse, Champignons", prices: ["5,00€"]},
            {name: "Champignons u. Beilage", ingredients:"Käse, Champignons, eine Beilage", prices: ["6,50€"]},
        ]
    },
    doener: {
    title: "Yaprak Döner Gerichte ⁹ ¹⁴ ¹⁸ ²⁰",
    items: [
            { name: "Dönertasche mit hausgemachten Fladenbrot", prices: ["9,00€"] },
            { name: "Jumbo Döner mit hausgemachten Fladenbrot", prices: ["14,50€"] },
            { name: "Portion Dönerfleisch", prices: ["11,00€"] },
            { name: "Döner Teller", prices: ["14,00€"] },
            { name: "Iskender", prices: ["14,00€"] },
            { name: "Dürüm mit hausgemachten Wrap", prices: ["9,50€"] },
            { name: "Pomm Döner", prices: ["9,50€"] }
        ]
    },
    tuerkisch: {
        title: "Türkische Spezialitäten ⁹ ¹⁴",
        items: [
        { name: "Lahmacun türkische Art (hausgemacht)", prices: ["5,50€"] },
        { name: "Lahmacun (hausgemacht) mit Salat", prices: ["8,80€"] },
        { name: "Lahmacun (hausgemacht) mit Dönerfleisch u. Salat", prices: ["10,00€"] },
        { name: "Sucuk Tasche mit hausgemachten Fladenbrot", prices: ["10,00€"] },
        { name: "Sucuk Dürüm mit hausgemachten Wrap", prices: ["11,00€"] },
        { name: "Köftetasche mit hausgemachten Fladenbrot", prices: ["9,00€"] },
        { name: "Köfte Dürüm mit hausgemachten Wrap", prices: ["9,50€"] },
        { name: "Köfteteller", prices: ["14,00€"] }
        ]
    },
    burger: {
        title: "Burger ³ ⁶ ¹⁶",
        items: [
        { name: "Hamburger hausgemachtes Petty 100g", prices: ["6,50€"] },
        { name: "Cheeseburger hausgemachtes Petty 100g", prices: ["6,80€"] },
        { name: "Chickenburger", prices: ["6,50€"] }
        ]
    },
    chicken: {
        title: "Chicken Wings & Nuggets",
        items: [
        { name: "Chicken Wings (hausgemacht) 6er", prices: ["8,80€"] },
        { name: "Chicken Wings (hausgemacht) 8er", prices: ["9,80€"] },
        { name: "Chicken Nuggets 6er", prices: ["5,80€"] },
        { name: "Chicken Nuggets 9er", prices: ["6,80€"] }
        ]
    },
    wurst: {
        title: "Wurst Gerichte ³ ⁶ ¹⁶",
        items: [
        { name: "Bratwurst Klassik", prices: ["3,60€"] },
        { name: "Currywurst", prices: ["4,50€"] },
        { name: "Jägerwurst", prices: ["4,70€"] },
        { name: "Bratwurst in Ungarische Art", prices: ["4,70€"] }
        ]
    },
    schnitzel: {
        title: "Schnitzel Gerichte ⁹ ¹¹ ¹⁴ ¹⁷",
        items: [
        { name: "Schnitzel", prices: ["8,20€"] },
        { name: "Jägerschnitzel", prices: ["9,20€"] },
        { name: "Schnitzel in Ungarische Art", prices: ["9,20€"] },
        ]
    },
    falafel: {
        title: "Falafel Gerichte",
        items: [
        { name: "Falafeltasche mit hausgemachten Fladenbrot", prices: ["9,00€"] },
        { name: "Falafel Teller", prices: ["14,00€"] },
        { name: "Falafel Dürüm mit hausgemachten Wrap", prices: ["9,50€"] }
        ]
    },
    vegetarisch: {
        title: "Vegetarische Gerichte ⁹ ¹⁴",
        items: [
        { name: "Salattasche mit hausgemachten Fladenbrot", prices: ["7,80€"] },
        { name: "Salat Dürüm mit hausgemachten Wrap", prices: ["8,80€"] },
        { name: "Pommes Tasche mit hausgemachten Fladenbrot", prices: ["8,00€"] },
        { name: "Pommes klein", prices: ["3,60€"] },
        { name: "Pommes groß", prices: ["4,60€"] },
        { name: "Kroketten", prices: ["4,20€"] },
        { name: "Bambi Scheibe", prices: ["3,20€"] }
        ]
    },
    salate: {
        title: "Salate",
        items: [
        { name: "Bauernsalat", prices: ["6,50€"] },
        { name: "Hirtensalat", prices: ["7,50€"] },
        { name: "Krautsalat", prices: ["4,50€"] }
        ]
    },
    saucen: {
        title: "SAUCEN",
        items: [
        { name: "Mayonnaise", prices: ["0,70€"] },
        { name: "Ketchup", prices: ["0,70€"] },
        { name: "Kräuterbutter", prices: ["1,00€"] },
        { name: "Tzatziki, Cocktail oder Kräutersouce", prices: ["2,00€"] },
        { name: "Joppie Souce", prices: ["2,00€"] },
        { name: "Jägersouce oder Sauce nach ungarischer Art", prices: ["2,00€"] },
        { name: "Sauce Hollandaise", prices: ["2,00€"] }
        ]
    },
    getraenke: {
        title: "SOFTDRINKS und BEER",
        items: [
        { name: "0,33l Softdrink", prices: ["2,50€"] },
        { name: "0,33l Beer", prices: ["3,00€"] },
        { name: "0,50l Softdrink", prices: ["3,00€"] },
        { name: "1,00l Softdrink", prices: ["3,50€"] },
        { name: "0,25l Ayran", prices: ["2,30€"] }
        ]
    },
    allergene: {
        title: "ALLERGENE und ZUSATZSTOFFE",
        items: [
            { no:"1)", name: "mit Farbstoff"},
            { no:"2)", name: "mit Konservierungsstoff"},
            { no:"3)", name: "mit Geschmacksverstärker"},
            { no:"4)", name: "geschwefelt / enthält Sulfit"},
            { no:"5)", name: "geschwärzt"},
            { no:"6)", name: "mit Stabilisator Phosphat"},
            { no:"7)", name: "mit Süßungsmittel"},
            { no:"8)", name: "koffeinhaltig"},
            { no:"9)", name: "enthält Gluten (Weizen)"},
            { no:"10)", name: "enthält Gluten (Gerste)"},
            { no:"11)", name: "enthält Ei"},
            { no:"12)", name: "enthält Nüsse"},
            { no:"13)", name: "enthält Erdnüsse"},
            { no:"14)", name: "enthält Laktose / Milch"},
            { no:"15)", name: "enthält Sellerie"},
            { no:"16)", name: "enthält Senf"},
            { no:"17)", name: "enthält Sesam"},
            { no:"18)", name: "enthält Soja"},
            { no:"19)", name: "Formfleisch-Erzeugnis"},
            { no:"20)", name: "Hackfleisch-Drehspieß"},
            { no:"21)", name: "Surimi"},
            { no:"22)", name: "Fisch"}
        ]
    }
 }