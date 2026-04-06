// ============================================================
// RESTAURANT CONFIG — Edit this file for each new restaurant
// ============================================================

const CONFIG = {

    // --- Identity ---
    name: "Rione XIV",
    subtitle: "Bistrot",
    type: { it: "Bistrot Italiano", en: "Italian Bistrot" },
    locationTag: { it: "Nel cuore di Borgo Pio, a due passi da San Pietro", en: "In the heart of Borgo Pio, steps from St. Peter's" },
    description: {
        it: "Cucina romana autentica, ingredienti freschi e porzioni generose. Un bistrot intimo dove ti senti a casa.",
        en: "Authentic Roman cuisine, fresh ingredients and generous portions. An intimate bistrot where you feel at home."
    },

    // --- About Section ---
    aboutHeading: { it: "Non un locale.<br>Una famiglia.", en: "Not just a place.<br>A family." },
    aboutText: [
        {
            it: "Solo 18 posti, un menu che cambia con le stagioni e la passione di una famiglia che cucina per te come cucinerebbe per i propri cari. Qui ogni piatto e fatto con calma, con ingredienti scelti al mattino.",
            en: "Just 18 seats, a menu that changes with the seasons, and the passion of a family that cooks for you like they would for their own. Here every dish is made with care, with ingredients chosen each morning."
        },
        {
            it: "Rione XIV e il bistrot nel cuore di Roma dove ti senti a casa. A due passi da Piazza San Pietro, lontano dal caos ma vicino a tutto.",
            en: "Rione XIV is the bistrot in the heart of Rome where you feel at home. Steps from St. Peter's Square, away from the chaos but close to everything."
        }
    ],

    // --- Stats (shown below about text) ---
    stats: [
        { value: "4.8", label: "TripAdvisor" },
        { value: "#136", label: { it: "su 11.500+ a Roma", en: "of 11,500+ in Rome" } }
    ],

    // --- Reviews ---
    reviews: [
        { text: "Exceptional food, very good wine list and reasonable prices.", cite: "— TripAdvisor" },
        { text: "The homemade pasta and desserts are some of the best in Rome.", cite: "— TripAdvisor" },
        { text: "The staff made us feel so welcome, like eating at a friend's home.", cite: "— Google Reviews" },
        { text: "Best carbonara and cacio e pepe we had in all of Rome!", cite: "— Google Reviews" },
        { text: "Tiny place, huge flavors. Worth every minute of the wait.", cite: "— Yelp" }
    ],

    // --- Marquee (scrolling text in hero) ---
    marquee: "Carbonara · Cacio e Pepe · Saltimbocca alla Romana · Melanzane alla Parmigiana · Rigatoni con le Polpette · Tiramisù · Lasagna · Bruschetta",

    // --- Menu ---
    menu: [
        {
            id: "bruschette",
            label: "Bruschette",
            groups: [{
                title: null,
                items: [
                    { name: "Aglio, Olio e Pepe", price: "4.50" },
                    { name: "Pomodoro e Basilico", price: "6.00" },
                    { name: "Mozzarella e Acciughe", price: "6.50" },
                    { name: "Marcetto, Noci e Miele", price: "6.50" },
                    { name: "Lardo di Colonnata", price: "6.50" },
                    { name: "Margherita", price: "6.50" },
                    { name: "Salmone Affumicato e Mozzarella", price: "6.50" },
                    { name: "Prosciutto di Parma e Mozzarella", price: "6.50" },
                    { name: "Pomodorini, Pesto e Scaglie di Parmigiano", price: "6.50" },
                    { name: "Tonno, Olive e Cipolla", price: "6.50" },
                    { name: "Mortadella, Stracchino e Pistacchi", price: "6.50" },
                    { name: "Marcetto al Tartufo e Noci", price: "6.50" },
                    { name: "Fiori di Zucca, Mozzarella e Acciughe", price: "6.50" }
                ]
            }]
        },
        {
            id: "antipasti",
            label: { it: "Antipasti", en: "Starters" },
            groups: [
                {
                    title: { it: "Taglieri (2 pers.)", en: "Boards (2 pers.)" },
                    items: [
                        { name: "Selezione di Salumi", price: "16.00" },
                        { name: "Tagliere di Formaggi con Miele e Composte", price: "16.00" },
                        { name: "Misto Salumi e Formaggi con Miele e Composte", price: "22.00" }
                    ]
                },
                {
                    title: { it: "Antipasti", en: "Appetizers" },
                    items: [
                        { name: "Caprese", price: "10.00" },
                        { name: "Bresaola, Rucola e Scaglie di Parmigiano", price: "12.00" },
                        { name: "Prosciutto e Mozzarella", price: "11.00" },
                        { name: "Carpaccio di Salmone, Rucola e Avocado", price: "13.00" },
                        { name: "Mortadella, Rucola, Parmigiano e Crema di Balsamico", price: "10.00" },
                        { name: "Cestino di Pane", price: "2.00" }
                    ]
                }
            ]
        },
        {
            id: "pasta",
            label: "Pasta",
            groups: [{
                title: null,
                items: [
                    { name: "Fettuccine Rione XIV", price: "15.00" },
                    { name: "Rigatoni all'Amatriciana", price: "14.00" },
                    { name: "Rigatoni con Polpette al Sugo", price: "15.00" },
                    { name: "Lasagna", price: "14.00" },
                    { name: "Tonnarelli Cacio e Pepe", price: "14.00" },
                    { name: "Tonnarelli alla Carbonara", price: "14.00" },
                    { name: "Tonnarelli alla Gricia", price: "14.00" },
                    { name: "Fettuccine ai Funghi Porcini", price: "14.00" },
                    { name: "Ravioli Ricotta e Spinaci Burro e Salvia", price: "14.00" },
                    { name: "Ravioli Ricotta e Spinaci Pomodoro e Basilico", price: "14.00" },
                    { name: "Gnocchi al Ragu Bolognese", price: "14.00" },
                    { name: "Fettuccine al Ragu Bolognese", price: "14.00" },
                    { name: "Tonnarelli Pomodoro e Basilico", price: "11.00" }
                ]
            }]
        },
        {
            id: "secondi",
            label: { it: "Secondi", en: "Main Courses" },
            groups: [
                {
                    title: { it: "Piatti Principali", en: "Main Dishes" },
                    items: [
                        { name: "Melanzane alla Parmigiana", price: "14.00" },
                        { name: "Polpette al Sugo", price: "15.00" },
                        { name: "Spiedini di Pollo con Patatine Fritte", price: "14.00" },
                        { name: "Saltimbocca alla Romana", price: "15.00" },
                        { name: "Tagliata di Manzo con Rucola, Parmigiano e Balsamico", price: "15.00" },
                        { name: "Petto di Pollo con Insalata Mista", price: "13.00" },
                        { name: "Scaloppina al Limone o al Vino", price: "14.00" }
                    ]
                },
                {
                    title: { it: "Contorni", en: "Sides" },
                    items: [
                        { name: "Cicoria Ripassata", price: "6.00" },
                        { name: "Fagioli all'Uccelletto", price: "7.00" },
                        { name: "Insalata Mista", price: "6.00" }
                    ]
                },
                {
                    title: { it: "Insalatone nel Cestino di Pane", en: "Salads in a Crispy Bread Bowl" },
                    items: [
                        { name: "Pollo, Pomodorini, Parmigiano, Lattuga e Ranch", price: "12.00" },
                        { name: "Tonno, Lattuga, Pomodorini, Olive e Salsa Yogurt", price: "12.00" },
                        { name: "Carpaccio di Salmone, Avocado, Lattuga e Salsa Yogurt", price: "12.00" },
                        { name: "Bacon, Noci, Mela, Lattuga e Salsa Miele e Senape", price: "12.00" }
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
                    { name: "Tiramisù", price: "7.00" },
                    { name: "Cheesecake Fragola, Cioccolato o Pistacchio", price: "7.00" },
                    { name: "Torta Frangipane al Pistacchio e Marmellata di Lamponi", price: "7.00" },
                    { name: "Brownie al Cioccolato con Gelato alla Panna", price: "7.00" },
                    { name: "Soufflé al Cioccolato", price: "7.00" },
                    { name: "Tartufo Nero / Bianco / Pistacchio", price: "5.00" },
                    { name: "Coppa Gelato", price: "5.00" }
                ]
            }]
        },
        {
            id: "bevande",
            label: { it: "Bevande", en: "Drinks" },
            groups: [
                {
                    title: { it: "Acqua e Bibite", en: "Water & Soft Drinks" },
                    items: [
                        { name: "Acqua Naturale / Frizzante 75cl", price: "3.00" },
                        { name: "Acqua Naturale / Frizzante 50cl", price: "2.00" },
                        { name: "Coca Cola / Coca Zero / Fanta 33cl", price: "3.00" },
                        { name: "Succo d'Arancia Yoga 20cl", price: "3.00" },
                        { name: "Kinley Lemon / Tonica 20cl", price: "3.00" },
                        { name: "Limonata San Pellegrino 20cl", price: "3.00" },
                        { name: "Thé San Benedetto Limone / Pesca 50cl", price: "3.00" }
                    ]
                },
                {
                    title: { it: "Birre 33cl", en: "Beer 33cl" },
                    items: [
                        { name: "Peroni / Nastro Azzurro / Ichnusa / Menabrea", price: "4.00" },
                        { name: "Menabrea Strong / Menabrea Red / Ichnusa Non Filtrata", price: "4.50" }
                    ]
                },
                {
                    title: { it: "Amari e Liquori", en: "Liqueurs & Spirits" },
                    items: [
                        { name: "Amaro del Capo / Montenegro / Fernet / Jagermeister / Limoncello / Sambuca", price: "3.50" },
                        { name: "Passito / Grappa / Zibibbo / Vodka / Amaretto Disaronno", price: "4.00" },
                        { name: "Rum / Whisky", price: "5.00" }
                    ]
                }
            ]
        }
    ],

    // --- Contact ---
    contact: {
        address: "Borgo Pio, 21<br>00193 Roma RM",
        addressShort: "Borgo Pio 21, Roma",
        phone: { number: "+390645682897", display: "06 4568 2897" },
        hours: {
            it: "Mar — Gio 19:30 — 23:00 · Ven 12:30 — 15:00 & 19:30 — 23:00 · Sab 12:00 — 15:00 & 19:30 — 23:00 · Dom 12:00 — 15:00 · Lun chiuso",
            en: "Tue — Thu 7:30 — 11 PM · Fri 12:30 — 3 PM & 7:30 — 11 PM · Sat 12 — 3 PM & 7:30 — 11 PM · Sun 12 — 3 PM · Mon closed"
        },
        payments: "Visa, Mastercard, Bancomat",
        wifi: { it: "Gratuito", en: "Free" },
        accessibility: { it: "Accesso disabili", en: "Wheelchair accessible" },
        mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2969.5!2d12.4280503!3d41.903661!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x132f60676df93375%3A0x6094410df133e8ce!2sRione%20XIV%20Bistrot!5e0!3m2!1sit!2sit!4v1",
        links: [
            { label: "Instagram", url: "https://www.instagram.com/rione_xiv/" },
            { label: "Facebook", url: "https://www.facebook.com/RIONEXIV/" },
            { label: "TripAdvisor", url: "https://www.tripadvisor.com/Restaurant_Review-g187791-d12459745-Reviews-RIONE_XIV_Bistrot-Rome_Lazio.html" }
        ]
    },

    // --- Theme (CSS variable overrides) ---
    // Any CSS variable from style.css can be overridden here.
    // Colors:
    //   --cream          Page background                 (default: #F4EDE4)
    //   --cream-dark     Subtle background accents        (default: #E8DED2)
    //   --ink            Main text color                  (default: #1A1612)
    //   --ink-light      Secondary text                   (default: #3D352C)
    //   --ink-muted      Muted labels & captions          (default: #8A7E72)
    //   --terracotta     Primary accent (links, stats)    (default: #B8522A)
    //   --terracotta-light  Lighter accent variant        (default: #D4724A)
    //   --olive          Secondary accent                 (default: #5C6B4A)
    // Fonts (include the Google Fonts link in index.html if changing):
    //   --font-display   Headings & titles                (default: 'Cormorant Garamond', serif)
    //   --font-body      Body text & UI                   (default: 'DM Sans', sans-serif)
    //   --font-hand      Handwritten accents              (default: 'Caveat', cursive)
    theme: {
        "--terracotta": "#8B4513",
        "--olive": "#2F4F4F"
    }
};
