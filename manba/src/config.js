/* =========================================================
   MR. SHAVERMA — SAYT SOZLAMALARI
   Narx, rasm, telefon va manzilni faqat shu faylda o'zgartiring,
   so'ng "npm run build" buyrug'ini ishga tushiring.
   ========================================================= */

const SITE = {
  // Sayt joylashgan manzil (domen). Oxirida "/" bo'lsin.
  url: "https://mrshaverma.uz/",
  name: "Mr. Shaverma",
  address: "Termiz shahar, Malika restoran orqasida, A.Navoiy 33B",
  addressShort: "A.Navoiy 33B",          // ko'cha va uy raqami (qidiruv tizimlari uchun)

  city: "Termiz",
  geo: { lat: 37.237854, lon: 67.277850 },
  yandexLink: "https://yandex.uz/maps/-/CXd4uZK4",
  opens: "11:00",
  closes: "03:00",
};

const CONTACT = {
  phone1: "+998776892121",
  phone2: "+998776892007",
  telegram: "https://t.me/+998776892121",   // Telegram username bo'lsa: "https://t.me/USERNAME"
  whatsapp: "https://wa.me/998776892121",
  instagram: "https://www.instagram.com/mr.shavermauz/",
};

// Sariq lentadagi so'zlar
const RIBBON = ["Shaurma", "Hot-dog", "Burger", "03:00 gacha ochiq", "Yetkazib berish", "Termiz"];

/* MENYU
   img: rasm fayli (images/menu/ papkasida). Hozirgi suratlar Wikimedia Commons'dan olingan namuna,
        mualliflari credits.json faylida. O'z suratingizni qo'yib, nomini shu yerda yozing,
        masalan: img: "images/shaurma-klassik.jpg"
   sizes: ikki o'lchamli taomlar uchun [nomi, narxi, "gramm · uzunlik"]
   badge: kartochkadagi yorliq; badgeType: "top" (qora), "hot" (to'q sariq), "new" (yashil) */
const F = n => `images/menu/${n}.webp`;
const MENU = [
  { cat: "Shaurma", emoji: "🌯", items: [
    { name: "Oddiy shaurma", price: 30000, weight: "350 g", length: "25 sm", badge: "Arzon",
      desc: "Tovuq go'shti, yangi bodring, pomidor, karam va oq sarimsoqli sous, yupqa lavashda.", img: F("shaurma-oddiy") },
    { name: "Klassik shaurma", price: 32000, weight: "400 g", length: "27 sm", badge: "Xit", badgeType: "top",
      desc: "Ko'proq go'sht, kartoshka fri, tuzlangan bodring va firma sousimiz. Eng ko'p sotiladigan taom.", img: F("shaurma-klassik") },
    { name: "Pishloqli shaurma", price: 35000, weight: "430 g", length: "27 sm",
      desc: "Klassik shaurma, ustidan eritilgan, cho'ziladigan pishloq. Grilda qizartiriladi.", img: F("shaurma-pishloq") },
  ]},
  { cat: "Hot-dog", emoji: "🌭", items: [
    { name: "Oddiy hot-dog", sizes: [["Kichik", 18000, "180 g · 18 sm"], ["Katta", 23000, "250 g · 25 sm"]],
      desc: "Yumshoq bulka, sosiska, bodring, ketchup va mayonez.", img: F("hotdog-oddiy") },
    { name: "Turkcha hot-dog", price: 31000, weight: "380 g", length: "30 sm", badge: "Katta",
      desc: "Uzun bulka ichida sosiska, kartoshka fri, sabzavotlar va maxsus sous.", img: F("hotdog-turkcha") },
    { name: "Amerikancha hot-dog", sizes: [["Kichik", 28000, "230 g · 20 sm"], ["Katta", 33000, "300 g · 28 sm"]],
      desc: "Grilda qizartirilgan sosiska, qovurilgan piyoz, gorchitsa va ketchup.", img: F("hotdog-american") },
    { name: "Shaurma hot-dog", sizes: [["Kichik", 28000, "280 g · 20 sm"], ["Katta", 32000, "350 g · 28 sm"]],
      desc: "Hot-dog bulkasi ichida shaurma go'shti, sabzavotlar va sarimsoqli sous.", img: F("hotdog-shaurma") },
    { name: "Achchiq hot-dog", price: 29000, weight: "280 g", length: "25 sm", badge: "Achchiq 🌶", badgeType: "hot",
      desc: "Achchiq sosiska, xalapenyo qalampiri va achchiq sous. Achchiqni yaxshi ko'radiganlar uchun.", img: F("hotdog-spicy") },
    { name: "Sweet BBQ Chicken", price: 38000, weight: "400 g", length: "30 sm", badge: "Yangi", badgeType: "new",
      desc: "Tovuq bo'laklari, shirin barbekyu sousi, pishloq va qovurilgan piyoz.", img: F("hotdog-bbq") },
    { name: "Qovurma tovuq", price: 30000, weight: "350 g", length: "25 sm",
      desc: "Qovurilgan tovuq go'shti, sabzavotlar va qaymoqli sous, yumshoq bulkada.", img: F("hotdog-tovuq") },
    { name: "Izgara et", price: 38000, weight: "400 g", length: "30 sm",
      desc: "Turkcha uslubda grilda pishirilgan mol go'shti, piyoz, ko'katlar va sous.", img: F("hotdog-izgara") },
  ]},
  { cat: "Burger", emoji: "🍔", items: [
    { name: "Burger", price: 36000, weight: "280 g", length: "Ø 11 sm",
      desc: "Mol go'shtidan kotlet, salat bargi, pomidor, tuzlangan bodring va burger sousi.", img: F("burger") },
    { name: "Cheeseburger", price: 40000, weight: "310 g", length: "Ø 11 sm",
      desc: "Mol go'shtidan kotlet, eritilgan cheddar pishlog'i, piyoz va firma sous.", img: F("cheeseburger") },
    { name: "Big Burger", price: 46000, weight: "420 g", length: "Ø 13 sm", badge: "Katta",
      desc: "Ikki qavat kotlet, ko'proq sabzavotlar va sous. Juda och qolganlar uchun.", img: F("big-burger") },
    { name: "Big Cheeseburger", price: 50000, weight: "460 g", length: "Ø 13 sm", badge: "Xit", badgeType: "top",
      desc: "Ikki qavat kotlet, ikki qavat pishloq, qovurilgan piyoz va maxsus sous.", img: F("big-cheeseburger") },
  ]},
];

module.exports = { SITE, CONTACT, RIBBON, MENU };
