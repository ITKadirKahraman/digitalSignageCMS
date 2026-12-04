const menu = {
    pizza: {
        title: "Pizza",
        sizes: ["24 cm", "30 cm"],
        items: [
            {name: "P1 Margherita",ingredients:"", prices: ["7,00€", "8,50€"]},
            {name: "P2 Salami", ingredients:"Salami", prices: ["8,50€", "10,00€"]},
            {name: "P3 Funghi", ingredients:"Champignons", prices: ["8,50€", "10,00€"]},
            {name: "P4 Cipolla", ingredients:"Zwiebeln", prices: ["8,50€", "10,00€"]},
            {name: "P5 Quattro Stagioni", ingredients:"Schinken, Salami, Pilz, Artischocken", prices: ["9,50€", "11,00€"]},
            {name: "P6 Tonno", ingredients:"Thunfisch", prices: ["9,50€", "11,00€"]},
            {name: "P7 Puglese", ingredients:"Kapern, Sardellen", prices: ["9,50€", "11,00€"]},
            {name: "P8 Sardellen", ingredients:"Sardellen", prices: ["8,50€", "10,00€"]},
            {name: "P9 Gamberetti", ingredients:"Garnelen, Knoblauchöl", prices: ["10,50€", "12,00€"]},
            {name: "P10 Frutti di Mare", ingredients:"Meeresfrüchte, Knoblauchöl", prices: ["11,00€", "12,00€"]},
            {name: "P11 Rotat", ingredients:"Salami, Paprika, Champignons", prices: ["11,00€", "12,00€"]},
            {name: "P12 Vulkano", ingredients:"Thunfisch, Paprika, Peperoni", prices: ["11,00€", "12,00€"]},
            {name: "P13 Hawaii", ingredients:"Schinken, Ananas", prices: ["9,50€", "11,00€"]},
            {name: "P14 Bombay", ingredients:"Hähnchenbrustfilet, Ananas", prices: ["11,00€", "12,00€"]},
            {name: "P15 Spinaci", ingredients:"Spinat, Knoblauchöl", prices: ["9,50€", "11,00€"]},
            {name: "P16 Broccoli", ingredients:"Brokkoli, Knoblauchöl", prices: ["9,50€", "11,00€"]},
            {name: "P17 Paprika", ingredients:"Paprika", prices: ["9,50€", "11,00€"]},
            {name: "P18 Vegetaria", ingredients:"Spinat, Broccoli, Paprika, Champignons, Knoblauchöl", prices: ["9,50€", "11,00€"]},
            {name: "P19 Italia", ingredients:"Spinat, Zwiebeln, Paprika", prices: ["11,00€", "12,00€"]},
            {name: "P20 Döner", ingredients:"Dönerfleisch, Zwiebeln", prices: ["11,00€", "12,00€"]},
            {name: "P21 Sucuk", ingredients:"Sucuk", prices: ["11,00€", "12,00€"]},
            {name: "P22 Bodrum", ingredients:"Dönerfleisch, Zwiebeln, Weißkäse, Peperoni", prices: ["11,00€", "12,00€"]},
            {name: "P23 Chef", ingredients:"Dönerfleisch, Zwiebeln, Tzaziki, Hollandaise, Tomaten", prices: ["11,00€", "12,00€"]},
            {name: "P24 Bolognese", ingredients:"Hackfleisch", prices: ["11,00€", "12,00€"]},
            {name: "P25 Calzone ⁵ ¹⁹", ingredients:"Schinken, Salami, Champignons, Oliven", prices: ["","12,00€"]}
        ]
    },
    pizzabroetchen: {
        title: "Pizzabrötchen ⁹ ¹⁴",
        sizes: ["8 Stück"],
        items: [
            {name: "ohne Füllung", ingredients:"", prices: ["5,00€"]},
            {name: "Käse", ingredients:"Käse", prices: ["6,00€"]},
            {name: "Salami", ingredients:"Käse, Salami", prices: ["7,00€"]},
            {name: "Schinken", ingredients:"Käse, Schinken", prices: ["7,00€"]},
            {name: "Spinat", ingredients:"Käse, Spinat", prices: ["7,00€"]},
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
            {name: "Lasagne", ingredients:"Käse, Bolognese, Sahne", prices: ["10,50€"]},
            {name: "Makkaroni", ingredients:"Käse, Bolognese, Sahne, Schinken", prices: ["11,80€"]},
            {name: "Spaghetti", ingredients:"Käse, Bolognese, Sahne", prices: ["11,80€"]},
            {name: "Reis", ingredients:"Käse, Bolognese, Sahne", prices: ["10,00€"]},
            {name: "Spaghetti mit Dönerfleisch", ingredients:"Käse, Bolognese, Sahne", prices: ["11,80€"]},
            {name: "Makkaroni m. Dönerfleisch", ingredients:"Käse, Bolognese, Sahne", prices: ["11,80€"]},
            {name: "Dönerfleisch", ingredients:"Käse, Tomatensauce, Dönerfleisch", prices: ["12,80€"]},
        ]
    },
    doener: {
    title: "Yaprak Döner Gerichte ⁹ ¹⁴ ¹⁸ ²⁰",
    items: [
            { name: "Dönertasche mit hausgemachten Fladenbrot", prices: ["8,20€"] },
            { name: "Jumbo Döner mit hausgemachten Fladenbrot", prices: ["14,00€"] },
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
        { name: "Lahmacun (hausgemacht) mit Salat", prices: ["7,50€"] },
        { name: "Lahmacun (hausgemacht) mit Dönerfleisch und Salat", prices: ["9,50€"] },
        { name: "Sucuk Tasche mit hausgemachten Fladenbrot", prices: ["9,50€"] },
        { name: "Sucuk Dürüm mit hausgemachten Wrap", prices: ["10,00€"] },
        { name: "Köftetasche mit hausgemachten Fladenbrot", prices: ["8,50€"] },
        { name: "Köfte Dürüm mit hausgemachten Wrap", prices: ["9,50€"] },
        { name: "Köfteteller mit zwei Beilagen", prices: ["13,50€"] }
        ]
    },
    burger: {
        title: "Burger ³ ⁶ ¹⁶",
        items: [
        { name: "Hamburger hausgemachtes Petty 100g", prices: ["6,00€"] },
        { name: "Cheeseburger hausgemachtes Petty 100g", prices: ["6,50€"] },
        { name: "Chickenburger", prices: ["6,00€"] }
        ]
    },
    chicken: {
        title: "Chicken Wings & Nuggets",
        items: [
        { name: "Chicken Wings (hausgemacht) 6er", prices: ["8,00€"] },
        { name: "Chicken Wings (hausgemacht) 12er", prices: ["15,00€"] },
        { name: "Chicken Nuggets 6er", prices: ["5,50€"] },
        { name: "Chicken Nuggets 9er", prices: ["6,50€"] }
        ]
    },
    wurst: {
        title: "Wurst Gerichte ³ ⁶ ¹⁶",
        items: [
        { name: "Bratwurst Klassik", prices: ["3,40€"] },
        { name: "Currywurst", prices: ["4,00€"] },
        { name: "Jägerwurst", prices: ["4,00€"] },
        { name: "Bratwurst in Ungarische Art", prices: ["4,00€"] }
        ]
    },
    schnitzel: {
        title: "Schnitzel Gerichte ⁹ ¹¹ ¹⁴ ¹⁷",
        items: [
        { name: "Schnitzel", prices: ["8,00€"] },
        { name: "Jägerschnitzel", prices: ["9,00€"] },
        { name: "Schnitzel in Ungarische Art", prices: ["9,00€"] },
        ]
    },
    falafel: {
        title: "Falafel Gerichte",
        items: [
        { name: "Falafeltasche mit hausgemachten Fladenbrot", prices: ["8,20€"] },
        { name: "Falafel Teller", prices: ["14,00€"] },
        { name: "Falafel Dürüm mit hausgemachten Wrap", prices: ["9,50€"] }
        ]
    },
    vegetarisch: {
        title: "Vegetarische Gerichte ⁹ ¹⁴",
        items: [
        { name: "Salattasche mit hausgemachten Fladenbrot", prices: ["7,50€"] },
        { name: "Salat Dürüm mit hausgemachten Wrap", prices: ["7,50€"] },
        { name: "Pommes Tasche mit hausgemachten Fladenbrot", prices: ["8,00€"] },
        { name: "Pommes klein", prices: ["3,40€"] },
        { name: "Pommes groß", prices: ["4,40€"] },
        { name: "Kroketten", prices: ["4,00€"] },
        { name: "Bambi Scheibe", prices: ["3,00€"] }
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
        { name: "Mayonnaise", prices: ["0,60€"] },
        { name: "Ketchup", prices: ["0,60€"] },
        { name: "Kräuterbutter", prices: ["2,00€"] },
        { name: "Tzatziki", prices: ["2,00€"] },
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
        { name: "0,25l Ayran", prices: ["2,20€"] }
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