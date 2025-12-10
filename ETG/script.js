const translations = {
    ka: {
      hero_title: "Elite Transfer Georgia",
      hero_sub: "კომფორტული და სანდო VIP ტრანსფერი საქართველოში",
      book_now: "დაჯავშნე Telegram-ით",
      srv_airport: "აეროპორტის ტრანსფერი",
      srv_tours: "ტურისტული ტურნეები",
      srv_rent: "ავტო გაქირავება მძღოლით",
      srv_corp: "კორპორატიული მომსახურება",
      cta_contact: "დაგვიკავშირდით WhatsApp/Viber-ში",
      srv1_title: "აეროპორტის ტრანსფერი",
      srv1_desc: "Tbilisi Airport → სასტუმრო",
      srv1_price: "70€-დან",
      srv2_title: "ტურისტული ტურნეები",
      srv2_desc: "დღიური ტური თბილისიდან",
      srv2_price: "150€-დან",
      srv3_title: "ავტო გაქირავება მძღოლით",
      srv3_desc: "Premium Mercedes V-Class",
      srv3_price: "საათობრივი / დღიური ტარიფი",
      about_title: "ჩვენს შესახებ",
      about_text: "„Elite Transfer Georgia“ გთავაზობთ პრემიუმ კლასის ტრანსპორტს, რათა თქვენი მოგზაურობა საქართველოში იყოს მაქსიმალურად კომფორტული და უსაფრთხო.",
      why_1: "Premium Mercedes-Benz მანქანები",
      why_2: "პროფესიონალი, გამოცდილება მქონე მძღოლები",
      why_3: "ინგლისურ და რუსულ ენაზე კომუნიკაცია",
      why_4: "24/7 მხარდაჭერა",
      contact_title: "კონტაქტი",
      phone_label: "ტელ:",
      email_label: "Email:",
      whatsapp_txt: "WhatsApp",
      viber_txt: "Viber"
    },
    en: {
      hero_title: "Elite Transfer Georgia",
      hero_sub: "Comfortable and reliable VIP transfer in Georgia",
      book_now: "Book via Telegram",
      srv_airport: "Airport Transfers",
      srv_tours: "Tourist Tours",
      srv_rent: "Car Rental with Driver",
      srv_corp: "Corporate Services",
      cta_contact: "Contact us on WhatsApp/Viber",
      srv1_title: "Airport Transfer",
      srv1_desc: "Tbilisi Airport → Hotel",
      srv1_price: "from €70",
      srv2_title: "Tourist Tours",
      srv2_desc: "Daily tours from Tbilisi",
      srv2_price: "from €150",
      srv3_title: "Car Rental with Driver",
      srv3_desc: "Premium Mercedes V-Class",
      srv3_price: "hourly / daily rates",
      about_title: "About Us",
      about_text: "Elite Transfer Georgia provides premium-class transportation to make your journey in Georgia as comfortable and safe as possible.",
      why_1: "Premium Mercedes-Benz vehicles",
      why_2: "Professional and experienced drivers",
      why_3: "English and Russian speaking staff",
      why_4: "24/7 support",
      contact_title: "Contact",
      phone_label: "Phone:",
      email_label: "Email:",
      whatsapp_txt: "WhatsApp",
      viber_txt: "Viber"
    },
    ru: {
      hero_title: "Elite Transfer Georgia",
      hero_sub: "Комфортный и надёжный VIP-трансфер по Грузии",
      book_now: "Забронировать через Telegram",
      srv_airport: "Аэропорт-трансфер",
      srv_tours: "Туристические туры",
      srv_rent: "Аренда авто с водителем",
      srv_corp: "Корпоративные услуги",
      cta_contact: "Свяжитесь с нами в WhatsApp/Viber",
      srv1_title: "Аэропорт-трансфер",
      srv1_desc: "Tbilisi Airport → Отель",
      srv1_price: "от 70€",
      srv2_title: "Туристические туры",
      srv2_desc: "Однодневные туры из Тбилиси",
      srv2_price: "от 150€",
      srv3_title: "Аренда авто с водителем",
      srv3_desc: "Премиум Mercedes V-Class",
      srv3_price: "почасовая / суточная оплата",
      about_title: "О нас",
      about_text: "Elite Transfer Georgia предоставляет транспорт премиум-класса, чтобы ваше путешествие по Грузии было максимально комфортным и безопасным.",
      why_1: "Премиум автомобили Mercedes-Benz",
      why_2: "Профессиональные и опытные водители",
      why_3: "Обслуживание на английском и русском языках",
      why_4: "Поддержка 24/7",
      contact_title: "Контакты",
      phone_label: "Тел:",
      email_label: "Email:",
      whatsapp_txt: "WhatsApp",
      viber_txt: "Viber"
    }
  };
  
  let currentLang = localStorage.getItem("lang") || "ka";
  
  // Update year automatically
  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("year");
    if(yearEl) yearEl.textContent = new Date().getFullYear();
  });
  
  // Apply translations
  function applyTranslations(lang){
    document.documentElement.lang = lang;
    Object.keys(translations[lang]).forEach(key=>{
      document.querySelectorAll(`[data-i18n="${key}"]`).forEach(el=>{
        el.textContent = translations[lang][key];
      });
    });
    currentLang = lang;
    localStorage.setItem("lang", lang);
    updateLinks();
  }
  
  // Update WhatsApp/Viber/Telegram links per language
  function updateLinks(){
    const phone = "+995591209120";
    const messages = {
      ka:"გამარჯობა, მსურს ტრანსფერის დაჯავშნა.",
      en:"Hello, I would like to book a transfer.",
      ru:"Здравствуйте, хочу забронировать трансфер."
    };
  
    const waUrl = "https://wa.me/" + phone.replace(/\D/g,"") + "?text=" + encodeURIComponent(messages[currentLang]);
    const viberUrl = "https://vb.me/";
    const telegramUrl = "https://t.me/Ninucaa1";
  
    const waBtn = document.getElementById("whatsapp-cta");
    const viberBtn = document.getElementById("viber-cta");
    const telegramBtn = document.getElementById("contact-telegram");
    const contactWa = document.getElementById("contact-wa");
    const contactViber = document.getElementById("contact-viber");
    const bookNow = document.getElementById("book-now");
  
    // Book Now ღილაკი Telegram-ზე
    if(bookNow){
      bookNow.setAttribute("href", telegramUrl);
      bookNow.setAttribute("target", "_blank");
    }
  
    // WhatsApp
    [waBtn, contactWa].forEach(el=>{if(el) el.setAttribute("href", waUrl);});
  
    // Viber
    [viberBtn, contactViber].forEach(el=>{if(el) el.setAttribute("href", viberUrl);});
  
    // Telegram button, თუ მჭირდება სხვა ღილაკი
    if(telegramBtn) telegramBtn.setAttribute("href", telegramUrl);
  }
  
  // Initialize language dropdown
  document.addEventListener("DOMContentLoaded", ()=>{
    applyTranslations(currentLang);
  
    const toggle = document.querySelector(".lang-toggle");
    const menu = document.querySelector(".lang-menu");
  
    toggle.addEventListener("click", ()=>{
      menu.style.display = menu.style.display === "block" ? "none" : "block";
    });
  
    menu.querySelectorAll("li").forEach(item=>{
      item.addEventListener("click", ()=>{
        const lang = item.getAttribute("data-lang");
        applyTranslations(lang);
        toggle.textContent = item.textContent + " ⌄";
        menu.style.display = "none";
      });
    });
  
    document.addEventListener("click", e=>{
      if(!e.target.closest(".lang-dropdown")){
        menu.style.display = "none";
      }
    });
  });
  