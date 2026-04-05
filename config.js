// ============================================================
// RESTAURANT CONFIG — Edit this file for each new restaurant
// ============================================================

const CONFIG = {

    // --- Identity ---
    name: "A Casa di Ale",
    subtitle: "Pisana",
    type: { it: "Ristorante Romano", en: "Roman Restaurant" },
    locationTag: { it: "Dal cuore della Pisana", en: "From the heart of Pisana" },
    description: {
        it: "Forno a legna, fettuccine fatte a mano e il sapore vero della cucina romana. Ogni sera, dalle 19.",
        en: "Wood-fired oven, handmade fettuccine and the true flavor of Roman cuisine. Every evening, from 7pm."
    },

    // --- About Section ---
    aboutHeading: { it: "Non un ristorante.<br>Una casa.", en: "Not a restaurant.<br>A home." },
    aboutText: [
        {
            it: "Qui non trovi piatti rivisitati o ingredienti che non sai pronunciare. Trovi la carbonara come la faceva nonna, le fettuccine tirate a mano la mattina, la pizza che esce dal forno a legna con i bordi neri giusti.",
            en: "Here you won't find reinterpreted dishes or ingredients you can't pronounce. You'll find carbonara like grandma used to make, fettuccine hand-rolled each morning, pizza from the wood-fired oven with perfectly charred edges."
        },
        {
            it: "A Casa di Ale e cosi: rumorosa, generosa, sincera. Come una cena a casa di amici — solo che qui i fritti li facciamo meglio.",
            en: "A Casa di Ale is like that: loud, generous, honest. Like dinner at a friend's house — except here the fried food is better."
        }
    ],

    // --- Stats (shown below about text) ---
    stats: [
        { value: "9.0", label: "su TheFork" },
        { value: "1900+", label: { it: "recensioni", en: "reviews" } }
    ],

    // --- Reviews ---
    reviews: [
        { text: "One of the best carbonara ever eaten!", cite: "— Google Reviews" },
        { text: "We tasted both fresh pasta and pizza, both excellent!", cite: "— Google Reviews" },
        { text: "A beautiful place.", cite: "— Teodora V., TheFork" },
        { text: "Great service and friendly staff, and you will pay low prices for dishes.", cite: "— TripAdvisor" },
        { text: "I got a fabulous carbonara.", cite: "— Google Reviews" }
    ],

    // --- Marquee (scrolling text in hero) ---
    marquee: "Carbonara · Cacio e Pepe · Amatriciana · Pizza al Forno a Legna · Suppli al Telefono · Carciofo alla Giudia · Tiramisu · Filetto de Baccala",

    // --- Menu ---
    // Each category has: id, label, note (optional), groups[]
    // Each group has: title (optional, null for no title), items[]
    // If a category has 2+ groups, they display in two columns
    menu: [
        {
            id: "pasta",
            label: { it: "Pasta Fatta a Mano", en: "Handmade Pasta" },
            note: { it: "Le nostre fettuccine sono fatte a mano ogni giorno.", en: "Our fettuccine are handmade fresh every day." },
            groups: [{
                title: null,
                items: [
                    { name: "A Famosa Cacio e Pepe", price: "10.90" },
                    { name: "A'a Carbonara", price: "11.90" },
                    { name: "All'Amatriciana", price: "12.90" },
                    { name: "A Meno cor Guanciale", price: "11.90" },
                    { name: "A'a Ciocia Ripassata", price: "10.90" },
                    { name: "Arrabbiate", price: "10.90" },
                    { name: "Cor Pesto Fatto da Noantri", price: "11.90" },
                    { name: "Cor Ragu", price: "11.90" },
                    { name: "Puttanesca co' Burrata", price: "12.90" },
                    { name: "Cor Ragu de Cinghiale", price: "13.90" },
                    { name: "Co'li Porcini", price: "13.90" }
                ]
            }]
        },
        {
            id: "pizza",
            label: { it: "Pizza", en: "Pizza" },
            groups: [
                {
                    title: { it: "Pizze Rosse", en: "Red Pizzas" },
                    items: [
                        { name: "Marinara", price: "5.90" },
                        { name: "Margherita", price: "6.90" },
                        { name: "Napoli", price: "7.90" },
                        { name: "Wurstel", price: "7.50" },
                        { name: "Funghi", price: "7.90" },
                        { name: "Rucola e Pachino", price: "7.90" },
                        { name: "Diavola", price: "8.50" },
                        { name: "Vegetariana", price: "8.50" },
                        { name: "Cipolla e Tonno", price: "8.90" },
                        { name: "Funghi e Sarsiccia", price: "8.90" },
                        { name: "Amatriciana", price: "8.90" },
                        { name: "Prosciutto", price: "8.90" },
                        { name: "Regina", price: "8.90" },
                        { name: "Capricciosa", price: "9.00" }
                    ]
                },
                {
                    title: { it: "Pizze Bianche", en: "White Pizzas" },
                    items: [
                        { name: "Pizza Crostino", price: "7.90" },
                        { name: "Funghi", price: "7.90" },
                        { name: "Primavera", price: "8.50" },
                        { name: "Provola e Speck", price: "8.50" },
                        { name: "Zucchine e Stracchino", price: "8.50" },
                        { name: "Carbonara", price: "8.90" },
                        { name: "Funghi e Sarsiccia", price: "8.90" },
                        { name: "Patate e Sarsiccia", price: "8.90" },
                        { name: "Cicoria e Sarsiccia", price: "8.90" },
                        { name: "Fiori di Zucca", price: "8.90" },
                        { name: "Bufala e Pachino", price: "8.90" },
                        { name: "Patate, Provola e Guanciale", price: "8.90" },
                        { name: "Quattro Formaggi", price: "8.90" },
                        { name: "Zucchine, Provola e Speck", price: "9.90" }
                    ]
                },
                {
                    title: { it: "So' Speciali", en: "Specials" },
                    items: [
                        { name: "Parmiggiana", price: "9.90" },
                        { name: "Burrata e Mortadella", price: "10.90" },
                        { name: "Salmone", price: "11.90" }
                    ]
                }
            ]
        },
        {
            id: "antipasti",
            label: { it: "Antipasti & Fritti", en: "Starters & Fried" },
            groups: [
                {
                    title: "Bruschette",
                    items: [
                        { name: "Bianca", price: "2.00" },
                        { name: "Pomodoro e Rughetta", price: "2.90" },
                        { name: "Cor Prosciutto", price: "4.50" },
                        { name: "Burrata e Alici", price: "4.90" },
                        { name: "Salmone e Rucola", price: "4.90" },
                        { name: "Full Misto x2", price: "12.90" }
                    ]
                },
                {
                    title: { it: "Taglieri", en: "Boards" },
                    items: [
                        { name: "Fornarina Pizza Pane", price: "4.00" },
                        { name: "Parmigianina con Bufala", price: "9.90" },
                        { name: "Caciottaro", price: "10.90" },
                        { name: "Caprese", price: "10.90" },
                        { name: "Contadina", price: "10.96" },
                        { name: "Bresaola Rucola e Grana", price: "11.90" },
                        { name: "Gran Pizzicarolo x2/3", price: "17.90" }
                    ]
                },
                {
                    title: { it: "Fritti Fatti 'Ncasa", en: "House-Made Fried" },
                    items: [
                        { name: "Suppli al Telefono", price: "2.50" },
                        { name: "Suppli Gricia", price: "2.90" },
                        { name: "'N Par de Crocchette", price: "3.50" },
                        { name: "Fiore de Zucca Fresco", price: "3.50" },
                        { name: "Zucchine a Fiammifero", price: "4.90" },
                        { name: "Er Vero Filetto de Baccala", price: "4.90" },
                        { name: "Spicchietti de Carciofi", price: "4.90" },
                        { name: "Carciofo a'a Giudia", price: "6.90" },
                        { name: "Marito & Moglie", price: "7.90" },
                        { name: "Sfilaccio di Pollo", price: "8.90" },
                        { name: "Gran Fritto Mano x2", price: "12.90" }
                    ]
                }
            ]
        },
        {
            id: "griglia",
            label: { it: "Griglia", en: "Grill" },
            groups: [
                {
                    title: { it: "La Griglia", en: "The Grill" },
                    items: [
                        { name: "Petto de Pollo", price: "11.90" },
                        { name: "Bistecca de Pollo", price: "12.90" },
                        { name: "Cotoletta Mpanata", price: "12.90" },
                        { name: "Arrosticini co'e Patate", price: "12.90" },
                        { name: "Bistecca di Maiale", price: "13.90" },
                        { name: "Bistecca de Manzo", price: "22.90" },
                        { name: "Tajata de Manzo", price: "23.90" },
                        { name: "Filetto de Manzo", price: "24.90" },
                        { name: "Bistecca de Black Angus", price: "26.90" },
                        { name: "Grigliata Mista x2", price: "33.90" }
                    ]
                },
                {
                    title: { it: "Insalate & Verdure", en: "Salads & Vegetables" },
                    items: [
                        { name: "Insalata", price: "4.90" },
                        { name: "Cicoria", price: "4.90" },
                        { name: "Misto de Verdure", price: "4.90" },
                        { name: "Patate al Forno", price: "5.00" },
                        { name: "Insalatona Bufala e Tonno", price: "9.90" },
                        { name: "Insalatona cor Pollo", price: "10.90" }
                    ]
                }
            ]
        },
        {
            id: "panini",
            label: { it: "Panini & Fornarine", en: "Sandwiches" },
            groups: [
                {
                    title: "Er Paninaro",
                    items: [
                        { name: "Er Classico", price: "10.90" },
                        { name: "'Ammericano", price: "11.90" },
                        { name: "'Ammericano a Roma", price: "12.90" },
                        { name: "Er Vegano", price: "9.90" },
                        { name: "Cor Sarmone", price: "11.90" },
                        { name: "Co 'a Sarsiccia", price: "9.90" }
                    ]
                },
                {
                    title: "Fornarine",
                    items: [
                        { name: "Mortazza", price: "8.50" },
                        { name: "Bufala e Prosciutto", price: "9.90" },
                        { name: "Prosciutto", price: "8.90" },
                        { name: "Verdure", price: "8.50" }
                    ]
                },
                {
                    title: "Crostini & Calzoni",
                    items: [
                        { name: "Crostino co l'Alici", price: "7.90" },
                        { name: "Crostino der Cardinale", price: "9.90" },
                        { name: "Crostino cor Sarmone", price: "11.90" },
                        { name: "Calzone Classico", price: "9.90" },
                        { name: "Calzone Vegetariano", price: "9.90" }
                    ]
                }
            ]
        },
        {
            id: "dolci",
            label: { it: "Dolci", en: "Desserts" },
            groups: [{
                title: null,
                items: [
                    { name: "Tiramisu Classico", price: "4.50" },
                    { name: "Panna Cotta", price: "4.50" },
                    { name: "Cheesecake", price: "5.00" },
                    { name: "Tortino al Cioccolato", price: "5.00" },
                    { name: "Dolce del Giorno", price: "6.00" },
                    { name: "Gelato Artigianale", price: "6.00" },
                    { name: "Zoccolette co'a Nutella", price: "7.50" }
                ]
            }]
        },
        {
            id: "bevande",
            label: { it: "Bevande", en: "Drinks" },
            groups: [
                {
                    title: { it: "Birre in Bottiglia", en: "Bottled Beer" },
                    items: [
                        { name: "Peroni 33cl", price: "3.00" },
                        { name: "Peroni 66cl", price: "4.00" },
                        { name: "Moretti 66cl", price: "4.50" },
                        { name: "Nastro Azzurro 66cl", price: "4.50" },
                        { name: "Tuborg 66cl", price: "4.50" },
                        { name: "Poretti 3 Luppoli", price: "4.50" },
                        { name: "Lupa 33cl", price: "6.00" },
                        { name: "Bulla 33cl", price: "6.00" },
                        { name: "Tre Scrocchi 33cl", price: "6.00" }
                    ]
                },
                {
                    title: { it: "Birre alla Spina", en: "Draft Beer" },
                    items: [
                        { name: "Tuborg 5% 0.4l", price: "6.00" },
                        { name: "Tuborg American IPA 5.9% 0.4l", price: "6.00" },
                        { name: "Tuborg Rossa 7% 0.4l", price: "6.00" }
                    ]
                },
                {
                    title: { it: "Acqua & Bibite", en: "Water & Soft Drinks" },
                    items: [
                        { name: "Caffe Espresso", price: "1.50" },
                        { name: "Acqua Liscia / Frizzante 0.75l", price: "2.00" },
                        { name: "Coca Cola / Coca Zero / Sprite", price: "3.00" },
                        { name: "Pepsi 1l", price: "5.00" }
                    ]
                },
                {
                    title: { it: "Amari & Digestivi", en: "Digestifs" },
                    items: [
                        { name: "Amari", price: "4.00" },
                        { name: "Limoncello", price: "4.00" },
                        { name: "Grappa Bianca", price: "4.00" },
                        { name: "Grappa Barrique", price: "4.00" }
                    ]
                }
            ]
        }
    ],

    // --- Contact ---
    contact: {
        address: "Via della Pisana, 325<br>00166 Roma RM",
        addressShort: "Via della Pisana 325, Roma",
        phone: { number: "+390687608964", display: "06 8760 8964" },
        hours: { it: "Tutti i giorni, 19:00 — 00:00", en: "Daily, 7:00 PM — Midnight" },
        payments: "Visa, Mastercard, Bancomat",
        wifi: { it: "Gratuito", en: "Free" },
        accessibility: { it: "Accesso disabili", en: "Wheelchair accessible" },
        mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2970.5!2d12.410689!3d41.8738887!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1325f57bdd36dafd%3A0x28971e8e81665b7e!2sA%20Casa%20di%20Ale%20-%20Pisana!5e0!3m2!1sit!2sit!4v1",
        links: [
            { label: "Instagram", url: "https://www.instagram.com/_acasadialepisanapreneste/" },
            { label: "TheFork", url: "https://www.thefork.it/ristorante/a-casa-di-ale-pisana-r524429" }
        ]
    },

    // --- Theme (CSS variable overrides) ---
    theme: {
        "--terracotta": "#B8522A",
        "--olive": "#5C6B4A"
    }
};
