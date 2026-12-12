
/* =========================================================
   WHAT IF? — THE WORLD OF IMPOSSIBLE QUESTIONS
   Complete JavaScript Application
========================================================= */

"use strict";

/* =========================
   1. HELPER FUNCTIONS
========================= */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const safeGet = (id) => document.getElementById(id);

const setText = (id, value) => {
    const element = safeGet(id);
    if (element) element.textContent = value ?? "";
};

const show = (element) => {
    if (element) element.classList.remove("hidden");
};

const hide = (element) => {
    if (element) element.classList.add("hidden");
};

const escapeHTML = (value = "") => {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
};

/* =========================
   2. QUESTIONS DATABASE
========================= */

const rawQuestions = [
    {
        id: "earth-1",
        category: "earth",
        icon: "🌍",
        title: {
            uz: "Agar Yer aylanishdan to‘xtasa nima bo‘ladi?",
            en: "What if Earth stopped rotating?",
            ru: "Что если Земля перестанет вращаться?"
        },
        description: "Yer o‘z o‘qi atrofida aylanishni birdan to‘xtatsa, sayyoramizda qanday o‘zgarishlar yuz beradi?",
        fact: "Yer ekvatorida aylanish tezligi taxminan 1670 km/soat.",
        intro: "Yerning aylanishi hayot uchun juda muhim. Uning keskin to‘xtashi ulkan oqibatlarga olib keladi.",
        reality: "Haqiqiy hayotda Yerning birdan to‘xtashi uchun tasavvur qilib bo‘lmaydigan darajada katta kuch kerak.",
        explanation: "Inersiya sababli atmosfera, okeanlar va Yer yuzasidagi jismlar harakatni davom ettirishga intiladi.",
        stages: [
            ["0 soniya", "Yer aylanishdan to‘xtaydi", "Sayyora aylanishi keskin sekinlashadi."],
            ["1 daqiqa", "Inersiya ta'siri", "Atmosfera va okeanlarda ulkan harakatlar yuzaga keladi."],
            ["1 soat", "Global o‘zgarishlar", "Iqlim va geografik tizimlarda keskin o‘zgarishlar boshlanadi."],
            ["1 kun", "Yangi Yer", "Sayyoradagi tabiiy muhit butunlay boshqacha ko‘rinishga keladi."]
        ]
    },
    {
        id: "earth-2",
        category: "earth",
        icon: "🌊",
        title: {
            uz: "Agar barcha okeanlar qurib qolsa-chi?",
            en: "What if all oceans disappeared?",
            ru: "Что если все океаны исчезнут?"
        },
        description: "Okeanlar yo‘qolsa, Yer yuzidagi hayot qanday o‘zgaradi?",
        fact: "Okeanlar Yer yuzasining taxminan 71 foizini egallaydi.",
        intro: "Okeanlar iqlim, kislorod aylanishi va oziq-ovqat zanjirida muhim rol o‘ynaydi.",
        reality: "Okeanlarning birdan yo‘qolishi tabiiy sharoitda sodir bo‘lishi mumkin emas.",
        explanation: "Suv aylanishi buziladi, ko‘plab ekotizimlar yo‘qoladi va global harorat o‘zgaradi.",
        stages: [
            ["0 soniya", "Okeanlar yo‘qoladi", "Sayyoramizning ulkan suv havzalari g‘oyib bo‘ladi."],
            ["1 kun", "Suv aylanishi buziladi", "Atmosferaga suv bug‘lanishi keskin kamayadi."],
            ["1 yil", "Iqlim o‘zgaradi", "Yog‘ingarchilik va harorat tizimlari o‘zgaradi."],
            ["100 yil", "Yangi ekotizim", "Yer yuzidagi hayot keskin o‘zgaradi."]
        ]
    },
    {
        id: "earth-3",
        category: "earth",
        icon: "🌋",
        title: {
            uz: "Agar barcha vulqonlar bir vaqtda uyg‘onsa?",
            en: "What if all volcanoes erupted?",
            ru: "Что если проснутся все вулканы?"
        },
        description: "Dunyodagi vulqonlar bir vaqtning o‘zida otilsa nima yuz beradi?",
        fact: "Yer yuzida yuzlab faol vulqonlar mavjud.",
        intro: "Vulqonlar Yer ichki energiyasining tashqi ko‘rinishidir.",
        reality: "Barcha vulqonlarning bir vaqtda otilishi ilmiy jihatdan kutilayotgan hodisa emas.",
        explanation: "Kul va gazlar atmosferaga tarqalib, ayrim hududlarda havo sifatiga va iqlimga ta'sir qilishi mumkin.",
        stages: [
            ["0 soniya", "Vulqonlar faollashadi", "Turli hududlarda vulqon faolligi ortadi."],
            ["1 soat", "Kul bulutlari", "Atmosferaga vulqon moddalari tarqaladi."],
            ["1 hafta", "Atmosfera ta'siri", "Havo sifati va transport tizimlariga ta'sir kuchayadi."],
            ["1 yil", "Iqlim oqibatlari", "Yirik otilishlar ayrim hududlarda vaqtinchalik sovishga sabab bo‘lishi mumkin."]
        ]
    },
    {
        id: "earth-4",
        category: "earth",
        icon: "🌙",
        title: {
            uz: "Agar Oy Yerga yaqinlashsa nima bo‘ladi?",
            en: "What if the Moon moved closer?",
            ru: "Что если Луна приблизится к Земле?"
        },
        description: "Oy orbitasi o‘zgarib, Yerga yaqinlashsa qanday oqibatlar yuzaga keladi?",
        fact: "Oy Yer atrofida o‘rtacha 384 400 km masofada aylanadi.",
        intro: "Oy Yerning suv to‘lqinlari va aylanishiga ta'sir ko‘rsatadi.",
        reality: "Oy orbitasining keskin o‘zgarishi uchun ulkan gravitatsion ta'sir kerak.",
        explanation: "Masofa kamayishi gravitatsion ta'sirni kuchaytirib, dengiz suvlaridagi to‘lqinlarni o‘zgartiradi.",
        stages: [
            ["0 soniya", "Oy yaqinlashadi", "Oy orbitasi o‘zgarishni boshlaydi."],
            ["1 kun", "Gravitatsiya kuchayadi", "Oy va Yer o‘rtasidagi tortishish ortadi."],
            ["1 oy", "To‘lqinlar o‘zgaradi", "Dengiz va okeanlardagi suv harakati o‘zgaradi."],
            ["Kelajak", "Orbita beqarorligi", "Juda katta yaqinlashuv Yer tizimiga jiddiy xavf tug‘dirishi mumkin."]
        ]
    },

    {
        id: "space-1",
        category: "space",
        icon: "☀️",
        title: {
            uz: "Agar Quyosh birdan yo‘qolsa?",
            en: "What if the Sun suddenly disappeared?",
            ru: "Что если Солнце внезапно исчезнет?"
        },
        description: "Quyosh yo‘qolsa, Yerda nimalar sodir bo‘ladi?",
        fact: "Quyosh nuri Yerga taxminan 8 daqiqa 20 soniyada yetib keladi.",
        intro: "Quyosh Yer uchun yorug‘lik va energiyaning asosiy manbaidir.",
        reality: "Quyoshning birdan yo‘qolishi ma'lum fizik qonunlarga ko‘ra real ssenariy emas.",
        explanation: "Yer Quyosh nurisiz qoladi va sayyora asta-sekin soviy boshlaydi.",
        stages: [
            ["0 soniya", "Quyosh yo‘qoladi", "Faraziy hodisa sodir bo‘ladi."],
            ["8 daqiqa", "Oxirgi yorug‘lik", "Quyoshdan kelayotgan so‘nggi yorug‘lik Yerga yetib keladi."],
            ["1 hafta", "Harorat pasayadi", "Yer yuzasi tez soviy boshlaydi."],
            ["1 yil", "Muzlagan sayyora", "Yer yuzasidagi ko‘plab hududlar nihoyatda sovuq bo‘lib qoladi."]
        ]
    },
    {
        id: "space-2",
        category: "space",
        icon: "🪐",
        title: {
            uz: "Agar Saturn halqalari yo‘qolsa?",
            en: "What if Saturn lost its rings?",
            ru: "Что если Сатурн потеряет кольца?"
        },
        description: "Saturnning mashhur halqalari birdan yo‘qolib qolsa nima bo‘ladi?",
        fact: "Saturn halqalari asosan muz va tosh bo‘laklaridan tashkil topgan.",
        intro: "Saturn halqalari Quyosh tizimidagi eng taniqli tuzilmalardan biridir.",
        reality: "Saturn halqalari vaqt o'tishi bilan o‘zgaradi va asta-sekin sayyoraga tushishi mumkin.",
        explanation: "Halqalar yo‘qolishi Saturnning ko‘rinishini o‘zgartiradi, ammo sayyoraning o‘zi saqlanib qoladi.",
        stages: [
            ["0 soniya", "Halqalar yo‘qoladi", "Saturnning mashhur halqalari ko‘rinmay qoladi."],
            ["1 kun", "Ko‘rinish o‘zgaradi", "Sayyora oddiyroq ko‘rinishga ega bo‘ladi."],
            ["1 yil", "Yangi kuzatuvlar", "Astronomlar sayyorani boshqacha kuzatishadi."],
            ["Kelajak", "Yangi Saturn", "Sayyora halqalarsiz ham o‘z orbitasida qoladi."]
        ]
    },
    {
        id: "space-3",
        category: "space",
        icon: "🚀",
        title: {
            uz: "Agar Yerda gravitatsiya yo‘qolsa?",
            en: "What if Earth's gravity disappeared?",
            ru: "Что если исчезнет гравитация Земли?"
        },
        description: "Yerning tortishish kuchi yo‘qolsa, odamlar va buyumlar bilan nima sodir bo‘ladi?",
        fact: "Gravitatsiya jismlarni bir-biriga tortadigan fundamental o‘zaro ta'sirdir.",
        intro: "Gravitatsiya Yer atmosferasi, okeanlari va tirik organizmlar uchun muhim.",
        reality: "Gravitatsiyaning birdan yo‘qolishi fizik jihatdan real ssenariy emas.",
        explanation: "Yerning tortishish kuchisiz atmosfera va okeanlar ham odatdagi holatini saqlab qola olmaydi.",
        stages: [
            ["0 soniya", "Gravitatsiya yo‘qoladi", "Jismlar Yerga odatdagidek tortilmaydi."],
            ["1 daqiqa", "Vaznsizlik", "Odamlar va buyumlar erkin harakatlana boshlaydi."],
            ["1 soat", "Atmosfera tarqaladi", "Atmosfera Yerga bog‘lanib turolmaydi."],
            ["1 kun", "Sayyora o‘zgaradi", "Yerning hozirgi tabiiy tizimi saqlanib qolmaydi."]
        ]
    },
    {
        id: "space-4",
        category: "space",
        icon: "🌌",
        title: {
            uz: "Agar qora tuynuk Quyosh tizimiga kirsa?",
            en: "What if a black hole entered our Solar System?",
            ru: "Что если чёрная дыра войдёт в Солнечную систему?"
        },
        description: "Qora tuynuk Quyosh tizimiga yaqinlashsa, sayyoralarga qanday ta'sir qiladi?",
        fact: "Qora tuynuk gravitatsiyasi juda kuchli bo‘lgan fazo hududidir.",
        intro: "Qora tuynuklar koinotdagi eng qiziqarli obyektlardan biridir.",
        reality: "Quyosh tizimiga xavfli darajada yaqin qora tuynuk ma'lum emas.",
        explanation: "Natija qora tuynukning massasi va qanchalik yaqin kelishiga bog‘liq.",
        stages: [
            ["0 soniya", "Qora tuynuk yaqinlashadi", "Kuchli gravitatsion obyekt tizimga kiradi."],
            ["1 kun", "Orbital ta'sir", "Yaqin obyektlarning orbitalari o‘zgarishi mumkin."],
            ["1 oy", "Sayyoralar harakati", "Gravitatsion ta'sir kuchayishi mumkin."],
            ["Kelajak", "Tizim o‘zgaradi", "Natija qora tuynuk massasi va trayektoriyasiga bog‘liq."]
        ]
    },

    {
        id: "human-1",
        category: "human",
        icon: "🧠",
        title: {
            uz: "Agar inson miyasi 100% ishlasa?",
            en: "What if humans used 100% of their brain?",
            ru: "Что если мозг человека работал на 100%?"
        },
        description: "Inson miyasi to‘liq imkoniyatlaridan foydalansa nima bo‘ladi?",
        fact: "Inson miyasi turli vazifalar uchun ko‘plab hududlardan foydalanadi.",
        intro: "Miya allaqachon kundalik faoliyatda deyarli barcha qismlaridan foydalanadi.",
        reality: "Miyaning faqat 10 foizi ishlaydi degan fikr ilmiy afsonadir.",
        explanation: "Miya faoliyati vazifaga qarab o‘zgaradi. Uning barcha qismlari bir vaqtda maksimal ishlashi shart emas.",
        stages: [
            ["0 soniya", "Miya faolligi", "Miya turli hududlarida faoliyat davom etadi."],
            ["1 daqiqa", "Axborot qayta ishlanadi", "Neyronlar o‘rtasida signallar almashadi."],
            ["1 soat", "Diqqat va xotira", "Kognitiv faoliyat vazifaga qarab o‘zgaradi."],
            ["Kelajak", "Miya imkoniyatlari", "Ta'lim va mashq orqali ayrim qobiliyatlarni rivojlantirish mumkin."]
        ]
    },
    {
        id: "human-2",
        category: "human",
        icon: "💤",
        title: {
            uz: "Agar inson umuman uxlamasa?",
            en: "What if humans never slept?",
            ru: "Что если человек никогда не будет спать?"
        },
        description: "Uyqu inson hayotidan butunlay yo‘qolsa qanday oqibatlar bo‘ladi?",
        fact: "Uyqu xotira, immunitet va miya faoliyati uchun muhim.",
        intro: "Uyqu tananing tiklanish jarayonlaridan biridir.",
        reality: "Uzoq muddat uyqusizlik sog‘liq uchun jiddiy xavf tug‘diradi.",
        explanation: "Uyqusizlik diqqat, xotira, kayfiyat va organizm faoliyatiga salbiy ta'sir ko‘rsatadi.",
        stages: [
            ["0 soat", "Uyqu yo‘q", "Organizm odatdagi tiklanish jarayonidan mahrum bo‘ladi."],
            ["24 soat", "Diqqat pasayadi", "Reaksiya va diqqat susayishi mumkin."],
            ["Bir necha kun", "Miya charchaydi", "Kognitiv faoliyat jiddiy buziladi."],
            ["Uzoq muddat", "Sog‘liq xavfi", "Surunkali uyqusizlik organizmga katta zarar yetkazadi."]
        ]
    },
    {
        id: "human-3",
        category: "human",
        icon: "❤️",
        title: {
            uz: "Agar inson yuragi to‘xtab qolsa?",
            en: "What if the human heart stopped?",
            ru: "Что если сердце человека остановится?"
        },
        description: "Yurak faoliyati to‘xtaganda organizmda qanday jarayonlar boshlanadi?",
        fact: "Yurak qonni butun tana bo‘ylab haydaydi.",
        intro: "Yurak qon aylanish tizimining asosiy a'zolaridan biridir.",
        reality: "Yurak to‘xtashi shoshilinch tibbiy yordam talab qiladigan favqulodda holatdir.",
        explanation: "Qon aylanishi to‘xtashi miya va boshqa a'zolarga kislorod yetib borishini buzadi.",
        stages: [
            ["0 soniya", "Yurak faoliyati to‘xtaydi", "Qon aylanishi keskin buziladi."],
            ["Bir necha soniya", "Miya kislorodsiz qoladi", "Miya faoliyati tez ta'sirlanadi."],
            ["Bir necha daqiqa", "Jiddiy xavf", "A'zolarda kislorod yetishmovchiligi kuchayadi."],
            ["Keyingi bosqich", "Tibbiy yordam", "Zudlik bilan shoshilinch yordam zarur."]
        ]
    },
    {
        id: "human-4",
        category: "human",
        icon: "🧬",
        title: {
            uz: "Agar inson 200 yil yashasa?",
            en: "What if humans lived for 200 years?",
            ru: "Что если люди жили бы 200 лет?"
        },
        description: "Inson umrining davomiyligi 200 yilga yetsa jamiyat qanday o‘zgaradi?",
        fact: "Hozircha insonning tasdiqlangan eng uzoq umri 122 yildan oshgan.",
        intro: "Uzoq umr ko‘rish biologiya va tibbiyotning muhim tadqiqot yo‘nalishidir.",
        reality: "200 yil yashash imkoniyati hozirgi insonlar uchun tasdiqlanmagan.",
        explanation: "Uzoq umr demografiya, iqtisodiyot, ta'lim va jamiyat tuzilishiga ta'sir qilishi mumkin.",
        stages: [
            ["0 yil", "Yangi imkoniyat", "Inson hayotining davomiyligi uzayadi."],
            ["50 yil", "Ta'lim o‘zgaradi", "Kasb va ta'limni bir necha marta yangilash mumkin."],
            ["100 yil", "Jamiyat o‘zgaradi", "Pensiya va iqtisodiy tizimlar qayta ko‘rib chiqiladi."],
            ["200 yil", "Yangi sivilizatsiya", "Avlodlar va jamiyat tuzilishi o‘zgarishi mumkin."]
        ]
    },

    {
        id: "animals-1",
        category: "animals",
        icon: "🦁",
        title: {
            uz: "Agar hayvonlar gapira olsa?",
            en: "What if animals could talk?",
            ru: "Что если животные могли говорить?"
        },
        description: "Hayvonlar insonlar bilan muloqot qila olsa dunyo qanday o‘zgaradi?",
        fact: "Ko‘plab hayvonlar murakkab aloqa tizimlariga ega.",
        intro: "Hayvonlar tovush, hid, tana harakati va boshqa signallar orqali muloqot qiladi.",
        reality: "Hayvonlar muloqotining ayrim shakllarini ilmiy usullar bilan o‘rganish mumkin.",
        explanation: "Agar ular inson tilida gapira olsa, odamlar va hayvonlar munosabati butunlay o‘zgarishi mumkin.",
        stages: [
            ["0 soniya", "Birinchi suhbat", "Hayvonlar insonlarga tushunarli tarzda murojaat qiladi."],
            ["1 kun", "Yangi muloqot", "Odamlar hayvonlar bilan suhbatlashishni boshlaydi."],
            ["1 yil", "Ilm-fan o‘zgaradi", "Hayvonlarning ehtiyojlari haqida ko‘proq ma'lumot olinadi."],
            ["Kelajak", "Yangi jamiyat", "Inson va hayvonlar munosabati o‘zgaradi."]
        ]
    },
    {
        id: "animals-2",
        category: "animals",
        icon: "🐝",
        title: {
            uz: "Agar asalarilar yo‘qolib qolsa?",
            en: "What if bees disappeared?",
            ru: "Что если пчёлы исчезнут?"
        },
        description: "Asalarilar yo‘qolsa, tabiat va oziq-ovqat tizimiga nima bo‘ladi?",
        fact: "Asalarilar ko‘plab o‘simliklarning changlanishiga yordam beradi.",
        intro: "Changlatuvchi hasharotlar ekotizimlar uchun juda muhim.",
        reality: "Asalarilar sonining kamayishi ayrim ekinlar hosildorligiga ta'sir qilishi mumkin.",
        explanation: "Boshqa changlatuvchilar ham mavjud, shuning uchun barcha o‘simliklar birdan yo‘qolib ketmaydi.",
        stages: [
            ["0 soniya", "Asalarilar yo‘qoladi", "Changlatish jarayonining bir qismi kamayadi."],
            ["1 yil", "Hosildorlik o‘zgaradi", "Ayrim ekinlarda changlanish kamayishi mumkin."],
            ["5 yil", "Ekotizim ta'siri", "O‘simliklar va hayvonlar o‘rtasidagi munosabat o‘zgaradi."],
            ["Kelajak", "Moslashuv", "Boshqa changlatuvchilar va qishloq xo‘jaligi usullari muhimlashadi."]
        ]
    },
    {
        id: "animals-3",
        category: "animals",
        icon: "🦕",
        title: {
            uz: "Agar dinozavrlar qaytib kelsa?",
            en: "What if dinosaurs returned?",
            ru: "Что если динозавры вернутся?"
        },
        description: "Dinozavrlar bugungi dunyoda yana paydo bo‘lsa nima sodir bo‘ladi?",
        fact: "Qushlar zamonaviy ilmiy tasnifda tirik dinozavrlar avlodidir.",
        intro: "Dinozavrlar millionlab yillar davomida Yer ekotizimlarida yashagan.",
        reality: "Yo‘qolib ketgan dinozavrlarni aynan avvalgi holida qaytarish hozircha imkonsiz.",
        explanation: "Ularning zamonaviy ekotizimga ta'siri turi, soni va yashash joyiga bog‘liq bo‘lardi.",
        stages: [
            ["0 soniya", "Dinozavrlar paydo bo‘ladi", "Yangi biologik hodisa yuz beradi."],
            ["1 hafta", "Ilmiy kuzatuv", "Olimlar ularning biologiyasini o‘rganadi."],
            ["1 yil", "Ekotizim ta'siri", "Boshqa turlar bilan munosabatlar shakllanadi."],
            ["Kelajak", "Yangi davr", "Tabiatni muhofaza qilish tizimlari o‘zgaradi."]
        ]
    },
    {
        id: "animals-4",
        category: "animals",
        icon: "🐋",
        title: {
            uz: "Agar barcha hayvonlar bir xil kattalikda bo‘lsa?",
            en: "What if all animals were the same size?",
            ru: "Что если все животные были одинакового размера?"
        },
        description: "Barcha hayvonlarning tanasi bir xil kattalikda bo‘lsa nima bo‘lardi?",
        fact: "Hayvonlarning tana kattaligi ularning energiya sarfi va yashash tarziga bog‘liq.",
        intro: "Tabiatda har bir hayvon o‘z muhitiga moslashgan.",
        reality: "Barcha hayvonlarning bir xil o‘lchamda bo‘lishi biologik jihatdan juda murakkab farazdir.",
        explanation: "Tana kattaligi nafas olish, oziqlanish, harakat va issiqlik almashinuviga ta'sir qiladi.",
        stages: [
            ["0 soniya", "O‘lchamlar tenglashadi", "Barcha hayvonlarning tana hajmi o‘zgaradi."],
            ["1 kun", "Moslashuv muammosi", "Organizm tizimlari yangi o‘lchamga mos kelmasligi mumkin."],
            ["1 yil", "Oziq zanjiri", "Yirtqich va o‘lja munosabatlari o‘zgaradi."],
            ["Kelajak", "Yangi tabiat", "Ekotizimlar butunlay boshqa ko‘rinishga keladi."]
        ]
    },

    {
        id: "technology-1",
        category: "technology",
        icon: "🤖",
        title: {
            uz: "Agar sun'iy intellekt dunyoni boshqarsa?",
            en: "What if AI governed the world?",
            ru: "Что если ИИ будет управлять миром?"
        },
        description: "Sun'iy intellekt davlatlar va jamiyatni boshqarishni boshlasa nima bo‘ladi?",
        fact: "Sun'iy intellekt allaqachon tibbiyot, ta'lim va sanoatda ishlatiladi.",
        intro: "AI katta hajmdagi ma'lumotlarni tahlil qilib, qaror qabul qilishga yordam beradi.",
        reality: "Hozirgi AI tizimlari mustaqil ravishda butun dunyoni boshqarmaydi.",
        explanation: "Bunday tizimlarda xavfsizlik, nazorat, adolat va inson huquqlari muhim masalalarga aylanadi.",
        stages: [
            ["0 soniya", "AI boshqaruvi", "Sun'iy intellekt qarorlar qabul qilishda markaziy rolga ega bo‘ladi."],
            ["1 yil", "Tizimlar o‘zgaradi", "Davlat xizmatlari va iqtisodiyotda avtomatlashtirish ortadi."],
            ["10 yil", "Jamiyat moslashadi", "Inson nazorati va qonunlar muhimlashadi."],
            ["Kelajak", "Yangi dunyo", "Natija AI qanday yaratilgani va boshqarilishiga bog‘liq."]
        ]
    },
    {
        id: "technology-2",
        category: "technology",
        icon: "📱",
        title: {
            uz: "Agar internet butunlay yo‘qolsa?",
            en: "What if the internet disappeared?",
            ru: "Что если интернет исчезнет?"
        },
        description: "Butun dunyoda internet ishlamay qolsa nimalar sodir bo‘ladi?",
        fact: "Internet milliardlab qurilmalarni o‘zaro bog‘laydi.",
        intro: "Internet zamonaviy aloqa va iqtisodiyotning muhim qismidir.",
        reality: "Global internet uzilishi juda katta texnik va tashkiliy hodisa bo‘lardi.",
        explanation: "Aloqa, moliya, logistika va ko‘plab xizmatlar muqobil tizimlarga tayanishga majbur bo‘ladi.",
        stages: [
            ["0 soniya", "Internet uziladi", "Onlayn xizmatlarga ulanish to‘xtaydi."],
            ["1 soat", "Aloqa qiyinlashadi", "Ko‘plab raqamli xizmatlar ishlamay qoladi."],
            ["1 kun", "Iqtisodiy ta'sir", "Banklar va kompaniyalar muqobil usullardan foydalanadi."],
            ["1 oy", "Yangi tizimlar", "Mahalliy va oflayn aloqa usullari rivojlanadi."]
        ]
    },
    {
        id: "technology-3",
        category: "technology",
        icon: "⚡",
        title: {
            uz: "Agar elektr energiyasi yo‘qolsa?",
            en: "What if electricity disappeared?",
            ru: "Что если исчезнет электричество?"
        },
        description: "Dunyoda elektr energiyasi bo‘lmasa, insoniyat qanday yashaydi?",
        fact: "Elektr energiyasi zamonaviy infratuzilmaning asosidir.",
        intro: "Elektr energiyasi sanoat, aloqa va kundalik hayotda ishlatiladi.",
        reality: "Elektr energiyasining butunlay yo‘qolishi hozirgi texnologik dunyo uchun real ssenariy emas.",
        explanation: "Transport, aloqa, tibbiyot va ishlab chiqarish tizimlari katta qiyinchilikka duch keladi.",
        stages: [
            ["0 soniya", "Elektr uziladi", "Elektr tarmoqlari ishlamay qoladi."],
            ["1 soat", "Shaharlar o‘zgaradi", "Yoritish va aloqa tizimlari izdan chiqadi."],
            ["1 kun", "Infratuzilma", "Suv ta'minoti va transportda muammolar paydo bo‘ladi."],
            ["1 hafta", "Moslashuv", "Jamiyat muqobil energiya manbalariga tayanadi."]
        ]
    },
    {
        id: "technology-4",
        category: "technology",
        icon: "🦾",
        title: {
            uz: "Agar robotlar insonlardan aqlliroq bo‘lsa?",
            en: "What if robots became smarter than humans?",
            ru: "Что если роботы станут умнее людей?"
        },
        description: "Robotlar inson aqlidan ustun bo‘lsa, kelajak qanday ko‘rinadi?",
        fact: "AI ayrim tor vazifalarda insondan tezroq ishlay oladi.",
        intro: "Robototexnika va sun'iy intellekt tez rivojlanmoqda.",
        reality: "Barcha sohalarda insondan ustun universal robot mavjud emas.",
        explanation: "Xavfsizlik, nazorat va inson bilan hamkorlik muhim masalalarga aylanadi.",
        stages: [
            ["0 soniya", "Yangi avlod robotlar", "Robotlarning imkoniyatlari kengayadi."],
            ["1 yil", "Ish jarayonlari", "Ko‘plab takroriy vazifalar avtomatlashtiriladi."],
            ["10 yil", "Yangi kasblar", "Inson va robot hamkorligi rivojlanadi."],
            ["Kelajak", "Texnologik jamiyat", "Natija insoniyatning texnologiyani qanday boshqarishiga bog‘liq."]
        ]
    },

    {
        id: "nature-1",
        category: "nature",
        icon: "🌳",
        title: {
            uz: "Agar barcha daraxtlar yo‘qolsa?",
            en: "What if all trees disappeared?",
            ru: "Что если все деревья исчезнут?"
        },
        description: "Dunyodagi barcha daraxtlar yo‘qolib qolsa, tabiatda nima o‘zgaradi?",
        fact: "O‘rmonlar ko‘plab hayvonlar va o‘simliklar uchun yashash joyidir.",
        intro: "Daraxtlar uglerod aylanishi, tuproq va suv tizimlari uchun muhim.",
        reality: "Barcha daraxtlarning birdan yo‘qolishi real tabiiy ssenariy emas.",
        explanation: "Biologik xilma-xillik, tuproq barqarorligi va uglerod aylanishi jiddiy zarar ko‘radi.",
        stages: [
            ["0 soniya", "Daraxtlar yo‘qoladi", "O‘rmon ekotizimlari o‘zgaradi."],
            ["1 yil", "Tuproq ta'siri", "Eroziya va yashash joylari yo‘qolishi kuchayadi."],
            ["10 yil", "Iqlim o‘zgarishi", "Uglerod aylanishi va mahalliy iqlimga ta'sir ortadi."],
            ["Kelajak", "Yangi ekotizim", "Ko‘plab turlar yashash muhitini yo‘qotadi."]
        ]
    },
    {
        id: "nature-2",
        category: "nature",
        icon: "❄️",
        title: {
            uz: "Agar Yerda muzlik davri boshlansa?",
            en: "What if a new ice age began?",
            ru: "Что если начнётся ледниковый период?"
        },
        description: "Yerda yangi muzlik davri boshlansa, insoniyatga qanday ta'sir qiladi?",
        fact: "Yer tarixida bir necha muzlik davrlari bo‘lgan.",
        intro: "Muzlik davrlari Yer iqlimining uzoq muddatli o‘zgarishlari bilan bog‘liq.",
        reality: "Yangi muzlik davri birdaniga boshlanmaydi.",
        explanation: "Harorat pasayishi muzliklar kengayishi, dengiz sathi va ekotizimlarga ta'sir qilishi mumkin.",
        stages: [
            ["0 yil", "Sovish boshlanadi", "Global harorat asta-sekin pasayadi."],
            ["100 yil", "Muzliklar kengayadi", "Ayrim hududlarda muz qoplami ortadi."],
            ["1000 yil", "Landshaft o‘zgaradi", "Tabiiy muhit va qirg‘oq chiziqlari o‘zgarishi mumkin."],
            ["Kelajak", "Yangi iqlim", "Insoniyat yangi sharoitlarga moslashadi."]
        ]
    },
    {
        id: "nature-3",
        category: "nature",
        icon: "🌪️",
        title: {
            uz: "Agar Yerda shamol bo‘lmasa?",
            en: "What if Earth had no wind?",
            ru: "Что если на Земле не будет ветра?"
        },
        description: "Atmosferada shamol harakati to‘xtasa, tabiat qanday o‘zgaradi?",
        fact: "Shamol atmosfera bosimi farqlari tufayli yuzaga keladi.",
        intro: "Shamol issiqlik va namlikning Yer bo‘ylab tarqalishida qatnashadi.",
        reality: "Atmosfera harakati butunlay to‘xtashi fizik jihatdan real emas.",
        explanation: "Shamol bo‘lmasa, havo almashinuvi, ob-havo va changlanish jarayonlari o‘zgaradi.",
        stages: [
            ["0 soniya", "Shamol to‘xtaydi", "Havo oqimlari harakati yo‘qoladi."],
            ["1 kun", "Havo almashinuvi", "Mahalliy havo sifati o‘zgaradi."],
            ["1 oy", "Ob-havo tizimi", "Namlik va harorat taqsimoti buziladi."],
            ["Kelajak", "Tabiat o‘zgaradi", "Ekotizimlar yangi muhitga moslasha olmaydi."]
        ]
    },
    {
        id: "nature-4",
        category: "nature",
        icon: "🌧️",
        title: {
            uz: "Agar Yerda yomg‘ir hech qachon yog‘masa?",
            en: "What if it never rained on Earth?",
            ru: "Что если на Земле никогда не будет дождя?"
        },
        description: "Yomg‘ir yog‘ishi butunlay to‘xtasa, hayot qanday o‘zgaradi?",
        fact: "Yomg‘ir suv aylanishining muhim bosqichidir.",
        intro: "Yog‘ingarchilik daryo, ko‘l va o‘simliklar uchun suv manbaidir.",
        reality: "Butun sayyorada yog‘ingarchilikning butunlay yo‘qolishi juda katta iqlim o‘zgarishini talab qiladi.",
        explanation: "Chuchuk suv zaxiralari kamayadi va quruqlik ekotizimlari zarar ko‘radi.",
        stages: [
            ["0 soniya", "Yomg‘ir to‘xtaydi", "Yog‘ingarchilik jarayoni to‘xtaydi."],
            ["1 oy", "Suv kamayadi", "Tuproq namligi pasayadi."],
            ["1 yil", "Qurg‘oqchilik", "Ko‘plab hududlarda suv tanqisligi kuchayadi."],
            ["Kelajak", "Yangi sharoit", "Hayot suv mavjud bo‘lgan hududlarga bog‘lanib qoladi."]
        ]
    },

    {
        id: "time-1",
        category: "time",
        icon: "⏳",
        title: {
            uz: "Agar vaqtni to‘xtata olsak?",
            en: "What if we could stop time?",
            ru: "Что если мы могли бы остановить время?"
        },
        description: "Inson vaqtni to‘xtatish imkoniga ega bo‘lsa, nimalar sodir bo‘ladi?",
        fact: "Vaqt fizikada fazo-vaqt tushunchasining muhim qismidir.",
        intro: "Vaqtni to‘xtatish fantastik g‘oya bo‘lib, zamonaviy fizikada inson uchun bunday imkoniyat mavjud emas.",
        reality: "Vaqtning hamma uchun bir vaqtda to‘xtashi ilmiy jihatdan tasdiqlanmagan.",
        explanation: "Nisbiylik nazariyasida vaqt kuzatuvchining harakati va gravitatsion maydonga bog‘liq.",
        stages: [
            ["0 soniya", "Vaqt to‘xtaydi", "Faraziy vaqt to‘xtashi sodir bo‘ladi."],
            ["1 daqiqa", "Harakat yo‘q", "Atrofdagi jarayonlar o‘zgarmaydi."],
            ["1 soat", "Yangi imkoniyat", "Faqat faraziy ssenariy doirasida harakat qilinadi."],
            ["Kelajak", "Vaqt qaytadi", "Vaqt yana odatdagi tarzda davom etadi."]
        ]
    },
    {
        id: "time-2",
        category: "time",
        icon: "🔮",
        title: {
            uz: "Agar kelajakni ko‘ra olsak?",
            en: "What if we could see the future?",
            ru: "Что если мы могли бы видеть будущее?"
        },
        description: "Inson kelajakdagi hodisalarni oldindan ko‘ra olsa, dunyo qanday bo‘ladi?",
        fact: "Ilmiy modellar kelajakdagi ayrim hodisalarni ehtimol sifatida bashorat qiladi.",
        intro: "Kelajakni aniq ko‘rish hozircha fantastik g‘oya hisoblanadi.",
        reality: "Ilmiy bashoratlar aniq natijani emas, ehtimollarni hisoblaydi.",
        explanation: "Aniq bashorat qilish imkoniyati qarorlar, iqtisodiyot va inson munosabatlarini o‘zgartirishi mumkin.",
        stages: [
            ["0 soniya", "Bashorat qobiliyati", "Inson kelajak haqidagi ma'lumotni oladi."],
            ["1 kun", "Qarorlar o‘zgaradi", "Odamlar kelajakdagi natijaga qarab qaror qiladi."],
            ["1 yil", "Jamiyat moslashadi", "Iqtisodiyot va siyosat yangi imkoniyatlarga moslashadi."],
            ["Kelajak", "Yangi dunyo", "Kelajakni bilishning o‘zi ham natijalarni o‘zgartirishi mumkin."]
        ]
    },
    {
        id: "time-3",
        category: "time",
        icon: "🕰️",
        title: {
            uz: "Agar o‘tmishga qaytish mumkin bo‘lsa?",
            en: "What if we could travel to the past?",
            ru: "Что если мы могли бы вернуться в прошлое?"
        },
        description: "Inson o‘tmishga qaytib, tarixni o‘zgartira olsa nima bo‘ladi?",
        fact: "Fizikada vaqt sayohati ko‘plab nazariy savollar bilan bog‘liq.",
        intro: "O‘tmishga sayohat ilmiy jihatdan tasdiqlangan texnologiya emas.",
        reality: "Hozirgi ilm-fan insonni o‘tmishga qaytarish usulini bilmaydi.",
        explanation: "O‘tmishni o‘zgartirish paradokslari nazariy fizikada muhokama qilinadi.",
        stages: [
            ["0 soniya", "Vaqt sayohati", "Inson o‘tmishga qaytadi."],
            ["1 soat", "Tarix bilan uchrashuv", "Tarixiy hodisalar kuzatiladi."],
            ["1 kun", "O‘zgarishlar", "Faraziy ravishda kichik qarorlar tarixga ta'sir qilishi mumkin."],
            ["Kelajak", "Vaqt paradoksi", "O‘tmishni o‘zgartirish oqibatlari noma'lum."]
        ]
    },

    {
        id: "science-1",
        category: "science",
        icon: "⚛️",
        title: {
            uz: "Agar atomlar yo‘qolib qolsa?",
            en: "What if atoms disappeared?",
            ru: "Что если атомы исчезнут?"
        },
        description: "Barcha atomlar yo‘qolsa, materiya bilan nima sodir bo‘ladi?",
        fact: "Oddiy materiyaning asosiy tarkibiy birliklari atomlardir.",
        intro: "Atomlar atrofimizdagi moddalarni tashkil etadi.",
        reality: "Atomlarning birdan yo‘qolishi fizik qonunlarga mos kelmaydigan farazdir.",
        explanation: "Atomlarsiz kimyoviy elementlar va odatdagi materiya mavjud bo‘la olmaydi.",
        stages: [
            ["0 soniya", "Atomlar yo‘qoladi", "Oddiy materiyaning tuzilishi buziladi."],
            ["1 soniya", "Moddalar o‘zgaradi", "Atomlardan tashkil topgan jismlar mavjud bo‘lmay qoladi."],
            ["1 daqiqa", "Kimyoviy tizimlar", "Kimyoviy birikmalar mavjud bo‘la olmaydi."],
            ["Kelajak", "Yangi fizika", "Bu faraz hozirgi fizik tushunchalarga mos kelmaydi."]
        ]
    },
    {
        id: "science-2",
        category: "science",
        icon: "🧲",
        title: {
            uz: "Agar Yer magnit maydonini yo‘qotsa?",
            en: "What if Earth lost its magnetic field?",
            ru: "Что если Земля потеряет магнитное поле?"
        },
        description: "Yerning magnit maydoni yo‘qolsa, sayyoramizga qanday ta'sir qiladi?",
        fact: "Yer magnit maydoni Quyosh shamolining bir qismini yo‘naltiradi.",
        intro: "Magnit maydon Yerning tashqi yadrosidagi harakatlar bilan bog‘liq.",
        reality: "Magnit maydon geologik vaqt davomida o‘zgarib turadi.",
        explanation: "Magnit maydonning zaiflashishi kosmik nurlanish va texnologik tizimlar uchun muhim bo‘lishi mumkin.",
        stages: [
            ["0 soniya", "Magnit maydon zaiflashadi", "Yerning magnit himoyasi kamayadi."],
            ["1 kun", "Kosmik ta'sir", "Ayrim sun'iy yo‘ldoshlar ko‘proq zararlanishi mumkin."],
            ["1 yil", "Texnologiya", "Navigatsiya va aloqa tizimlariga ta'sir bo‘lishi mumkin."],
            ["Kelajak", "Moslashuv", "Tirik organizmlar va texnologiyalar o‘zgaruvchan sharoitga moslashadi."]
        ]
    },
    {
        id: "science-3",
        category: "science",
        icon: "🧪",
        title: {
            uz: "Agar suv qaynash haroratida muzlasa?",
            en: "What if water froze at its boiling point?",
            ru: "Что если вода замерзала бы при температуре кипения?"
        },
        description: "Suvning muzlash harorati o‘zgarsa, tabiat qanday o‘zgaradi?",
        fact: "Oddiy bosimda sof suv 0°C da muzlaydi va 100°C da qaynaydi.",
        intro: "Suvning fizik xususiyatlari Yer hayotining shakllanishida muhim.",
        reality: "Bunday o‘zgarish suvning molekulyar xususiyatlari o‘zgarganini anglatadi.",
        explanation: "Suvning holat o‘zgarishlari iqlim, tirik organizmlar va kimyoviy jarayonlarga ta'sir qiladi.",
        stages: [
            ["0 soniya", "Yangi xususiyat", "Suvning muzlash harorati o‘zgaradi."],
            ["1 soat", "Suv tizimlari", "Daryo va ko‘llarning holati o‘zgaradi."],
            ["1 kun", "Organizmlar", "Suvga bog‘liq tirik organizmlar zarar ko‘rishi mumkin."],
            ["Kelajak", "Yangi tabiat", "Yerning suv aylanishi va ekotizimlari o‘zgaradi."]
        ]
    }
];

const questions = rawQuestions.map(question => ({
    ...question,
    stages: question.stages || []
}));

/* =========================
   3. APPLICATION STATE
========================= */

let currentQuestion = null;
let currentStage = 0;
let currentFilter = "all";
let currentSearch = "";
let currentLanguage = "uz";
let isPlaying = false;
let animationFrame = null;
let canvasFrame = 0;

let favorites = [];

try {
    favorites = JSON.parse(localStorage.getItem("whatif-favorites")) || [];
} catch {
    favorites = [];
}

let questionCount = questions.length;

/* =========================
   4. CATEGORY NAMES
========================= */

const categoryNames = {
    earth: "Yer va tabiat",
    space: "Koinot",
    human: "Inson",
    animals: "Hayvonot",
    technology: "Texnologiya",
    nature: "Tabiat",
    time: "Vaqt",
    science: "Ilm-fan"
};

const categoryIcons = {
    earth: "🌍",
    space: "🚀",
    human: "🧠",
    animals: "🐾",
    technology: "🤖",
    nature: "🌿",
    time: "⏳",
    science: "⚛️"
};

/* =========================
   5. TOAST NOTIFICATION
========================= */

function toast(message) {
    const element = safeGet("toast");

    if (element) {
        element.textContent = message;
        element.classList.add("show");

        clearTimeout(toast.timer);

        toast.timer = setTimeout(() => {
            element.classList.remove("show");
        }, 2500);
    } else {
        console.log(message);
    }
}

/* =========================
   6. RENDER QUESTION CARDS
========================= */

function getQuestionTitle(question) {
    return question.title[currentLanguage] || question.title.uz;
}

function renderQuestions() {
    const grid = safeGet("questionGrid");
    if (!grid) return;

    let filtered = questions.filter(question => {
        const matchesCategory =
            currentFilter === "all" ||
            question.category === currentFilter;

        const searchText = (
            getQuestionTitle(question) + " " +
            question.description + " " +
            question.category
        ).toLowerCase();

        const matchesSearch = searchText.includes(
            currentSearch.toLowerCase()
        );

        return matchesCategory && matchesSearch;
    });

    grid.innerHTML = "";

    filtered.forEach((question, index) => {
        const isFavorite = favorites.includes(question.id);

        const card = document.createElement("article");
        card.className = "question-card";
        card.dataset.id = question.id;

        card.innerHTML = `
            <div class="question-card-top">
                <span class="question-icon">${question.icon}</span>

                <button
                    class="favorite-btn ${isFavorite ? "active" : ""}"
                    data-favorite="${question.id}"
                    aria-label="Sevimlilarga qo‘shish">
                    ${isFavorite ? "♥" : "♡"}
                </button>
            </div>

            <span class="question-category">
                ${categoryIcons[question.category]}
                ${categoryNames[question.category]}
            </span>

            <h3>${escapeHTML(getQuestionTitle(question))}</h3>

            <p>${escapeHTML(question.description)}</p>

            <button
                class="explore-card-btn"
                data-open="${question.id}">
                O‘rganish
                <span>→</span>
            </button>
        `;

        grid.appendChild(card);
    });

    setText("resultsCount", filtered.length + " ta natija");
    setText("questionCount", questions.length);

    const emptyState = safeGet("emptyState");

    if (filtered.length === 0) {
        show(emptyState);
    } else {
        hide(emptyState);
    }
}

/* =========================
   7. FAVORITES
========================= */

function saveFavorites() {
    localStorage.setItem(
        "whatif-favorites",
        JSON.stringify(favorites)
    );
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
        toast("Sevimlilardan olib tashlandi");
    } else {
        favorites.push(id);
        toast("Sevimlilarga qo‘shildi ❤️");
    }

    saveFavorites();
    renderQuestions();
    renderFavorites();
}

function renderFavorites() {
    const grid = safeGet("favoriteGrid");
    const empty = safeGet("favoriteEmpty");

    if (!grid) return;

    const favoriteQuestions = questions.filter(q =>
        favorites.includes(q.id)
    );

    grid.innerHTML = "";

    setText("favoriteCount", favoriteQuestions.length);

    if (favoriteQuestions.length === 0) {
        show(empty);
        return;
    }

    hide(empty);

    favoriteQuestions.forEach(question => {
        const card = document.createElement("article");
        card.className = "question-card";

        card.innerHTML = `
            <div class="question-card-top">
                <span class="question-icon">${question.icon}</span>
                <button
                    class="favorite-btn active"
                    data-favorite="${question.id}">
                    ♥
                </button>
            </div>

            <h3>${escapeHTML(getQuestionTitle(question))}</h3>

            <p>${escapeHTML(question.description)}</p>

            <button
                class="explore-card-btn"
                data-open="${question.id}">
                O‘rganish →
            </button>
        `;

        grid.appendChild(card);
    });
}

/* =========================
   8. OPEN SIMULATION
========================= */

function openSimulation(id) {
    const question = questions.find(item => item.id === id);

    if (!question) {
        console.error("Savol topilmadi:", id);
        toast("Savol topilmadi!");
        return;
    }

    const simulation = safeGet("simulationView");

    if (!simulation) {
        console.error(
            "HTML ichida simulationView elementi topilmadi!"
        );

        toast("Simulyatsiya HTML elementi topilmadi!");
        return;
    }

    currentQuestion = question;
    currentStage = 0;
    isPlaying = true;

    show(simulation);

    const sections = $$("main > section");

    sections.forEach(section => {
        if (section.id !== "simulationView") {
            hide(section);
        }
    });

    const appSections = $$(".page-section");

    appSections.forEach(section => hide(section));

    showSimulationInfo();
    drawTimeline();
    updateStage();

    history.replaceState(
        null,
        "",
        "#question=" + encodeURIComponent(question.id)
    );

    simulation.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    startSimulation();
}

/* =========================
   9. SIMULATION INFORMATION
========================= */

function showSimulationInfo() {
    if (!currentQuestion) return;

    const q = currentQuestion;

    setText("simCategory", categoryNames[q.category]);
    setText("simTitle", getQuestionTitle(q));
    setText("simIntro", q.intro);
    setText("simReality", q.reality);
    setText("scientificExplanation", q.explanation);
    setText("didYouKnow", q.fact);
    setText("realityCheck", q.reality);
}

/* =========================
   10. TIMELINE
========================= */

function drawTimeline() {
    if (!currentQuestion) return;

    const points = safeGet("timelinePoints");
    if (!points) return;

    points.innerHTML = "";

    currentQuestion.stages.forEach((stage, index) => {
        const point = document.createElement("button");

        point.className = "timeline-point";
        point.textContent = index + 1;
        point.dataset.stage = index;

        if (index === currentStage) {
            point.classList.add("active");
        }

        point.addEventListener("click", () => {
            currentStage = index;
            updateStage();
        });

        points.appendChild(point);
    });

    updateTimelineProgress();
}

function updateTimelineProgress() {
    const progress = safeGet("timelineProgress");

    if (!progress || !currentQuestion) return;

    const total = currentQuestion.stages.length;
    const percentage = total > 1
        ? (currentStage / (total - 1)) * 100
        : 100;

    progress.style.width = percentage + "%";
}

/* =========================
   11. UPDATE SIMULATION STAGE
========================= */

function updateStage() {
    if (!currentQuestion) return;

    const stages = currentQuestion.stages;
    const stage = stages[currentStage];

    if (!stage) return;

    setText("stageNumber", String(currentStage + 1).padStart(2, "0"));
    setText("stageTime", stage[0]);
    setText("stageIndex", `${currentStage + 1} / ${stages.length}`);
    setText("stageTitle", stage[1]);
    setText("stageDescription", stage[2]);
    setText("stageVisualLabel", stage[1]);
    setText("canvasCaption", stage[2]);

    const previous = safeGet("prevStage");
    const next = safeGet("nextStage");

    if (previous) previous.disabled = currentStage === 0;
    if (next) next.disabled = currentStage === stages.length - 1;

    $$(".timeline-point").forEach((point, index) => {
        point.classList.toggle("active", index === currentStage);
        point.classList.toggle("completed", index < currentStage);
    });

    updateTimelineProgress();
    drawSimulation();
}

/* =========================
   12. NEXT / PREVIOUS STAGE
========================= */

function nextStage() {
    if (!currentQuestion) return;

    if (currentStage < currentQuestion.stages.length - 1) {
        currentStage++;
        updateStage();
    } else {
        isPlaying = false;
        stopSimulation();
        toast("Simulyatsiya yakunlandi!");
    }
}

function previousStage() {
    if (!currentQuestion) return;

    if (currentStage > 0) {
        currentStage--;
        updateStage();
    }
}

function restartSimulation() {
    if (!currentQuestion) return;

    currentStage = 0;
    isPlaying = true;

    updateStage();
    startSimulation();

    toast("Simulyatsiya qayta boshlandi");
}

/* =========================
   13. CANVAS SIMULATION
========================= */

function drawSimulation() {
    const canvas = safeGet("simulationCanvas");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.clientWidth || 600;
    const height = canvas.clientHeight || 350;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (
        canvas.width !== Math.floor(width * dpr) ||
        canvas.height !== Math.floor(height * dpr)
    ) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.clearRect(0, 0, width, height);

    const gradient = ctx.createRadialGradient(
        width / 2,
        height / 2,
        10,
        width / 2,
        height / 2,
        Math.max(width, height) / 1.2
    );

    gradient.addColorStop(0, "#14264b");
    gradient.addColorStop(1, "#050816");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Stars
    for (let i = 0; i < 90; i++) {
        const x = (i * 137.5 + canvasFrame * 0.15) % width;
        const y = (i * 83.7) % height;

        ctx.beginPath();
        ctx.arc(x, y, (i % 3) * 0.4 + 0.7, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.65)";
        ctx.fill();
    }

    const colors = {
        earth: "#2797ff",
        space: "#a875ff",
        human: "#ff6688",
        animals: "#f3b34d",
        technology: "#35d6cb",
        nature: "#44d68b",
        time: "#d6a4ff",
        science: "#62c9ff"
    };

    const color = colors[currentQuestion?.category] || "#398cff";

    const centerX = width / 2;
    const centerY = height / 2;

    const pulse = Math.sin(canvasFrame * 0.035) * 7;

    // Orbit
    ctx.beginPath();
    ctx.ellipse(
        centerX,
        centerY,
        125 + pulse,
        48 + pulse * 0.3,
        -0.2,
        0,
        Math.PI * 2
    );

    ctx.strokeStyle = "rgba(255,255,255,0.22)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Main object
    const objectGradient = ctx.createRadialGradient(
        centerX - 25,
        centerY - 25,
        5,
        centerX,
        centerY,
        75
    );

    objectGradient.addColorStop(0, "#ffffff");
    objectGradient.addColorStop(0.12, color);
    objectGradient.addColorStop(1, "#071329");

    ctx.beginPath();
    ctx.arc(centerX, centerY, 62 + pulse * 0.3, 0, Math.PI * 2);
    ctx.fillStyle = objectGradient;
    ctx.fill();

    ctx.shadowBlur = 35;
    ctx.shadowColor = color;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Satellite object
    const angle = canvasFrame * 0.015;

    const satelliteX = centerX + Math.cos(angle) * 125;
    const satelliteY = centerY + Math.sin(angle) * 48;

    ctx.beginPath();
    ctx.arc(satelliteX, satelliteY, 9, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(satelliteX, satelliteY, 15, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.stroke();

    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.font = "12px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        currentQuestion ? currentQuestion.icon : "🌍",
        centerX,
        centerY + 5
    );
}

/* =========================
   14. ANIMATION LOOP
========================= */

function animateSimulation() {
    if (!isPlaying) return;

    canvasFrame++;

    drawSimulation();

    animationFrame = requestAnimationFrame(animateSimulation);
}

function startSimulation() {
    stopSimulation();

    isPlaying = true;
    animateSimulation();
}

function stopSimulation() {
    if (animationFrame) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
    }
}

/* =========================
   15. SEARCH
========================= */

function setupSearch() {
    const search = safeGet("searchInput");
    const clear = safeGet("clearSearch");

    if (search) {
        search.addEventListener("input", event => {
            currentSearch = event.target.value;
            renderQuestions();
        });
    }

    if (clear) {
        clear.addEventListener("click", () => {
            if (search) search.value = "";

            currentSearch = "";
            renderQuestions();
        });
    }
}

/* =========================
   16. CATEGORY FILTERS
========================= */

function setupFilters() {
    $$(".filter-chip").forEach(button => {
        button.addEventListener("click", () => {
            $$(".filter-chip").forEach(item =>
                item.classList.remove("active")
            );

            button.classList.add("active");

            currentFilter = button.dataset.filter || "all";

            renderQuestions();
        });
    });

    $$("[data-category]").forEach(button => {
        button.addEventListener("click", () => {
            currentFilter = button.dataset.category;

            $$(".filter-chip").forEach(item => {
                item.classList.toggle(
                    "active",
                    item.dataset.filter === currentFilter
                );
            });

            renderQuestions();

            safeGet("questionGrid")?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    });
}

/* =========================
   17. EVENT DELEGATION
========================= */

function setupCardEvents() {
    document.addEventListener("click", event => {
        const favoriteButton = event.target.closest("[data-favorite]");

        if (favoriteButton) {
            event.preventDefault();
            event.stopPropagation();

            toggleFavorite(favoriteButton.dataset.favorite);
            return;
        }

        const openButton = event.target.closest("[data-open]");

        if (openButton) {
            event.preventDefault();

            openSimulation(openButton.dataset.open);
            return;
        }
    });
}

/* =========================
   18. RANDOM QUESTION
========================= */

function randomQuestion() {
    if (!questions.length) return;

    const randomIndex = Math.floor(Math.random() * questions.length);

    openSimulation(questions[randomIndex].id);
}

/* =========================
   19. NAVIGATION
========================= */

function goHome() {
    stopSimulation();

    currentQuestion = null;
    isPlaying = false;

    hide(safeGet("simulationView"));

    $$(".page-section").forEach(section => show(section));

    $$("main > section").forEach(section => show(section));

    history.replaceState(null, "", location.pathname);

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    renderQuestions();
}

/* =========================
   20. THEME SWITCH
========================= */

function setupTheme() {
    const themeButton = safeGet("themeToggle");
    let savedTheme = localStorage.getItem("whatif-theme");

    if (!savedTheme) savedTheme = "dark";

    document.body.classList.toggle(
        "light-mode",
        savedTheme === "light"
    );

    document.body.classList.toggle(
        "dark",
        savedTheme === "dark"
    );

    if (themeButton) {
        themeButton.addEventListener("click", () => {
            const isLight = document.body.classList.toggle("light-mode");

            document.body.classList.toggle("dark", !isLight);

            localStorage.setItem(
                "whatif-theme",
                isLight ? "light" : "dark"
            );
        });
    }
}

/* =========================
   21. LANGUAGE SWITCH
========================= */

const translations = {
    uz: {
        explore: "O‘rganish",
        favorite: "Sevimlilar",
        empty: "Hech qanday savol topilmadi",
        search: "Savollarni qidirish...",
        next: "Keyingi",
        previous: "Oldingi"
    },
    en: {
        explore: "Explore",
        favorite: "Favorites",
        empty: "No questions found",
        search: "Search questions...",
        next: "Next",
        previous: "Previous"
    },
    ru: {
        explore: "Изучить",
        favorite: "Избранное",
        empty: "Вопросы не найдены",
        search: "Поиск вопросов...",
        next: "Далее",
        previous: "Назад"
    }
};

function setupLanguage() {
    const languageSelect = safeGet("languageSelect");

    if (!languageSelect) return;

    const savedLanguage = localStorage.getItem("whatif-language");

    if (savedLanguage && translations[savedLanguage]) {
        currentLanguage = savedLanguage;
        languageSelect.value = savedLanguage;
    }

    languageSelect.addEventListener("change", event => {
        const language = event.target.value;

        if (!translations[language]) return;

        currentLanguage = language;

        localStorage.setItem("whatif-language", language);

        renderQuestions();
        renderFavorites();

        if (currentQuestion) {
            showSimulationInfo();
            updateStage();
        }
    });
}

/* =========================
   22. SHARE SIMULATION
========================= */

async function shareQuestion() {
    if (!currentQuestion) return;

    const title = getQuestionTitle(currentQuestion);

    const shareData = {
        title: "WHAT IF?",
        text: title,
        url: window.location.href
    };

    try {
        if (navigator.share) {
            await navigator.share(shareData);
        } else {
            await navigator.clipboard.writeText(
                title + "\n" + window.location.href
            );

            toast("Havola nusxalandi!");
        }
    } catch (error) {
        if (error.name !== "AbortError") {
            console.error(error);
            toast("Ulashishda xatolik yuz berdi");
        }
    }
}

/* =========================
   23. MOBILE NAVBAR
========================= */

function setupMobileMenu() {
    const toggle = safeGet("mobileToggle");
    const menu = safeGet("navMenu");

    if (!toggle || !menu) return;

    toggle.addEventListener("click", () => {
        menu.classList.toggle("active");
        toggle.classList.toggle("active");
    });

    menu.addEventListener("click", event => {
        if (event.target.closest("a")) {
            menu.classList.remove("active");
            toggle.classList.remove("active");
        }
    });
}

/* =========================
   24. KEYBOARD SHORTCUTS
========================= */

function setupKeyboard() {
    document.addEventListener("keydown", event => {
        const tag = document.activeElement?.tagName;

        if (
            tag === "INPUT" ||
            tag === "TEXTAREA" ||
            tag === "SELECT"
        ) return;

        if (event.key === "Escape") {
            goHome();
        }

        if (event.key === "ArrowRight" && currentQuestion) {
            nextStage();
        }

        if (event.key === "ArrowLeft" && currentQuestion) {
            previousStage();
        }

        if (event.code === "Space" && currentQuestion) {
            event.preventDefault();

            if (isPlaying) {
                isPlaying = false;
                stopSimulation();
            } else {
                startSimulation();
            }
        }

        if (event.key.toLowerCase() === "r") {
            if (currentQuestion) restartSimulation();
        }
    });
}

/* =========================
   25. BUTTONS
========================= */

function setupButtons() {
    safeGet("randomBtn")?.addEventListener("click", randomQuestion);
    safeGet("surpriseBtn")?.addEventListener("click", randomQuestion);

    safeGet("exploreBtn")?.addEventListener("click", () => {
        safeGet("questionGrid")?.scrollIntoView({
            behavior: "smooth"
        });
    });

    safeGet("nextStage")?.addEventListener("click", nextStage);
    safeGet("prevStage")?.addEventListener("click", previousStage);

    safeGet("restartBtn")?.addEventListener("click", restartSimulation);

    safeGet("playBtn")?.addEventListener("click", () => {
        if (isPlaying) {
            isPlaying = false;
            stopSimulation();
        } else {
            startSimulation();
        }
    });

    safeGet("backBtn")?.addEventListener("click", goHome);

    safeGet("shareBtn")?.addEventListener("click", shareQuestion);

    safeGet("resetFilters")?.addEventListener("click", () => {
        currentFilter = "all";
        currentSearch = "";

        const search = safeGet("searchInput");
        if (search) search.value = "";

        $$(".filter-chip").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.filter === "all"
            );
        });

        renderQuestions();
    });

    safeGet("clearHistoryBtn")?.addEventListener("click", () => {
        favorites = [];
        saveFavorites();
        renderFavorites();
        renderQuestions();

        toast("Sevimlilar tozalandi");
    });

    safeGet("searchFocus")?.addEventListener("click", () => {
        safeGet("searchInput")?.focus();
    });
}

/* =========================
   26. PROGRESS BAR
========================= */

function setupScrollProgress() {
    const progress = safeGet("progressBar");

    if (!progress) return;

    window.addEventListener("scroll", () => {
        const scrollable =
            document.documentElement.scrollHeight - window.innerHeight;

        const percentage = scrollable > 0
            ? (window.scrollY / scrollable) * 100
            : 0;

        progress.style.width = percentage + "%";
    }, { passive: true });
}

/* =========================
   27. PARTICLES
========================= */

function createParticles() {
    const container = safeGet("particles");

    if (!container) return;

    container.innerHTML = "";

    for (let i = 0; i < 35; i++) {
        const particle = document.createElement("span");

        particle.className = "particle";

        particle.style.left = Math.random() * 100 + "%";
        particle.style.top = Math.random() * 100 + "%";
        particle.style.animationDelay = Math.random() * 8 + "s";
        particle.style.animationDuration =
            (5 + Math.random() * 8) + "s";

        container.appendChild(particle);
    }
}

/* =========================
   28. CANVAS RESIZE
========================= */

function setupCanvasResize() {
    window.addEventListener("resize", () => {
        if (currentQuestion) drawSimulation();
    });
}

/* =========================
   29. URL QUESTION RESTORE
========================= */

function restoreQuestionFromURL() {
    const match = location.hash.match(/question=([^&]+)/);

    if (!match) return;

    try {
        const id = decodeURIComponent(match[1]);

        if (questions.some(q => q.id === id)) {
            openSimulation(id);
        }
    } catch (error) {
        console.error("URL savolini tiklashda xatolik:", error);
    }
}

/* =========================
   30. INITIALIZE APPLICATION
========================= */

function initializeApp() {
    console.log("WHAT IF? application started.");

    renderQuestions();
    renderFavorites();

    setupSearch();
    setupFilters();
    setupCardEvents();
    setupTheme();
    setupLanguage();
    setupMobileMenu();
    setupKeyboard();
    setupButtons();
    setupScrollProgress();
    setupCanvasResize();

    createParticles();

    setText("questionCount", questionCount);

    hide(safeGet("loader"));

    restoreQuestionFromURL();
}

/* =========================
   31. START
========================= */

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeApp);
} else {
    initializeApp();
}
function updateStage() {
    if (!currentQuestion) return;

    const stages = currentQuestion.stages;

    if (!stages || stages.length === 0) {
        toast("Bu savolda bosqichlar mavjud emas!");
        return;
    }

    const stage = stages[currentStage];

    if (!stage) return;

    setText("stageNumber", String(currentStage + 1).padStart(2, "0"));
    setText("stageTime", stage[0]);
    setText("stageIndex", `${currentStage + 1} / ${stages.length}`);
    setText("stageTitle", stage[1]);
    setText("stageDescription", stage[2]);
    setText("stageVisualLabel", stage[1]);
    setText("canvasCaption", stage[2]);

    const prev = safeGet("prevStage");
    const next = safeGet("nextStage");

    if (prev) prev.disabled = currentStage === 0;
    if (next) next.disabled = currentStage === stages.length - 1;

    $$(".timeline-point").forEach((point, index) => {
        point.classList.toggle("active", index === currentStage);
        point.classList.toggle("completed", index < currentStage);
    });

    updateTimelineProgress();
    drawSimulation();
}