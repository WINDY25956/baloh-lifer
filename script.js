const form = document.querySelector("#contact-form");
const status = document.querySelector(".form-status");
const languageSelect = document.querySelector("#language-select");

const translations = {
  de: {
    title: "Baloh Lifer — Persönlicher Fahrdienst",
    nav: ["Leistungen", "Kontakt"],
    call: "WhatsApp",
    eyebrow: "Persönlich · Sicher · Pünktlich",
    hero: "Ihr Fahrer.<br>Jede Straße.<br><span>Jeder Auftrag.</span>",
    heroText: "Persönlicher Fahrdienst in Hanau und im Umkreis von bis zu 30 Kilometern — flexibel, diskret und rund um die Uhr.",
    send: "Auftrag senden", servicesLink: "Unsere Leistungen",
    meta: [["Hanau", "Einsatzgebiet"], ["100%", "Zuverlässig"], ["30 km", "Umkreis"]],
    introKicker: "01 / Leistungen", intro: "Mobilität und Lieferung —<br>aus einer Hand.",
    introCopy: "Nicht nur von A nach B: Ich passe mich Ihrem Auftrag an — für private Fahrten, Geschäftsbedarf, Einkäufe, Begleitung oder individuelle Transporte in Hanau und im Umkreis von bis zu 30 Kilometern.",
    serviceTitles: ["Privat- & Chauffeurfahrten", "Kurier- & Lieferdienst", "Geschäftsfahrten", "Langstrecke & Transfer", "Einkäufe & Besorgungen", "Individueller Auftrag"],
    serviceTexts: ["Komfortable Fahrten zu Terminen, Veranstaltungen, Flughäfen, Bahnhöfen oder für einen entspannten Abend.", "Dokumente, Pakete und Waren werden direkt zugestellt — auch dringend oder außerhalb der Geschäftszeiten.", "Zuverlässige Mobilität für Kundentermine, Besprechungen, Messebesuche und Mitarbeitertransporte.", "Regionale und überregionale Fahrten mit persönlicher Planung und direkter Abwicklung.", "Ich erledige Abholungen und Einkäufe und bringe die gewünschten Artikel zuverlässig zu Ihnen.", "Ihr Wunsch passt nicht in eine Kategorie? Beschreiben Sie ihn einfach — wir prüfen gemeinsam die Lösung."],
    inquiry: "Anfragen",
    contactKicker: "02 / Kontakt", contact: "Bereit für die<br>nächste Fahrt?",
    contactText: "Teilen Sie mir kurz mit, was Sie benötigen. Mein Einsatzgebiet umfasst Hanau und einen Umkreis von bis zu 30 Kilometern. Ich melde mich persönlich mit Verfügbarkeit und Angebot.",
    form: [["Name", "Ihr Name"], ["Telefon oder E-Mail", "Wie dürfen wir Sie erreichen?"], "Worum geht es?", "Wunschdatum", ["Abholort", "Straße, Ort"], ["Ziel", "Straße, Ort oder flexibel"], ["Ihre Nachricht", "Personenzahl, Größe der Sendung, Besonderheiten oder Ihr individueller Wunsch..."]],
    options: ["Privat- & Chauffeurfahrt", "Kurier- & Lieferauftrag", "Geschäftsfahrt", "Langstrecke & Transfer", "Einkäufe & Besorgungen", "Individueller Auftrag"],
    submit: "Nachricht senden", success: "Vielen Dank! Ihre Anfrage wurde vorbereitet.", phone: "Telefon"
  },
  ru: {
    title: "Baloh Lifer — Персональный водитель",
    nav: ["Услуги", "Контакты"], call: "WhatsApp",
    eyebrow: "Лично · Безопасно · Пунктуально",
    hero: "Ваш водитель.<br>Любая дорога.<br><span>Любое поручение.</span>",
    heroText: "Персональный сервис водителя в Ханау и в радиусе до 30 километров — гибко, конфиденциально и круглосуточно.",
    send: "Отправить заказ", servicesLink: "Наши услуги",
    meta: [["Ханау", "Зона работы"], ["100%", "Надёжно"], ["30 км", "Радиус"]],
    introKicker: "01 / Услуги", intro: "Мобильность и доставка —<br>в одном месте.",
    introCopy: "Не просто из пункта А в пункт Б: я адаптируюсь к вашему заказу — частные поездки, деловые поездки, покупки, сопровождение и индивидуальный транспорт в Ханау и в радиусе до 30 км.",
    serviceTitles: ["Частные поездки и шофёр", "Курьер и доставка", "Деловые поездки", "Дальние поездки и трансфер", "Покупки и поручения", "Индивидуальный заказ"],
    serviceTexts: ["Комфортные поездки на встречи, мероприятия, в аэропорт, на вокзал или для приятного вечера.", "Документы, посылки и товары доставляются напрямую — срочно или вне обычного времени.", "Надёжная мобильность для деловых встреч, конференций, выставок и транспортировки сотрудников.", "Поездки по региону и на дальние расстояния с персональным планированием.", "Я могу забрать покупки или поручить мне заказать и доставить нужные товары.", "Ваш запрос не подходит ни под одну категорию? Просто опишите его — мы найдём решение."],
    inquiry: "Заказать",
    contactKicker: "02 / Контакты", contact: "Готовы к<br>следующей поездке?",
    contactText: "Кратко опишите, что вам нужно. Зона работы — Ханау и радиус до 30 километров. Я лично сообщу о наличии и предложу цену.",
    form: [["Имя", "Ваше имя"], ["Телефон или e-mail", "Как с вами связаться?"], "Что вам нужно?", "Желаемая дата", ["Откуда", "Улица, город"], ["Куда", "Улица, город или гибко"], ["Сообщение", "Количество людей, размер отправления, особенности или индивидуальный запрос..."]],
    options: ["Частная поездка / шофёр", "Курьер и доставка", "Деловая поездка", "Дальняя поездка и трансфер", "Покупки и поручения", "Индивидуальный заказ"],
    submit: "Отправить сообщение", success: "Спасибо! Ваш запрос подготовлен.", phone: "Телефон"
  },
  tr: {
    title: "Baloh Lifer — Özel Şoför Hizmeti",
    nav: ["Hizmetler", "İletişim"], call: "WhatsApp",
    eyebrow: "Kişisel · Güvenli · Dakik",
    hero: "Sizin şoförünüz.<br>Her yol.<br><span>Her görev.</span>",
    heroText: "Hanau ve 30 kilometre çevresinde esnek, gizli ve 7/24 kişisel sürüş hizmeti.",
    send: "Sipariş gönder", servicesLink: "Hizmetlerimiz",
    meta: [["Hanau", "Çalışma alanı"], ["%100", "Güvenilir"], ["30 km", "Çevre"]],
    introKicker: "01 / Hizmetler", intro: "Mobilite ve teslimat —<br>tek noktadan.",
    introCopy: "Sadece A'dan B'ye değil: özel yolculuklar, iş seyahatleri, alışveriş, refakat ve bireysel taşıma taleplerinize Hanau ve 30 km çevresinde uyum sağlıyorum.",
    serviceTitles: ["Özel & Şoförlü Yolculuk", "Kurye & Teslimat", "İş Yolculukları", "Uzun Mesafe & Transfer", "Alışveriş & Temsilcilik", "Özel Sipariş"],
    serviceTexts: ["Randevular, etkinlikler, havaalanı, tren istasyonu veya rahat bir akşam için konforlu sürüş.", "Belgeler, paketler ve ürünler doğrudan teslim edilir — acil veya mesai saatleri dışında.", "Müşteri randevuları, toplantılar, fuarlar ve personel taşımaları için güvenilir mobilite.", "Kişisel planlama ve doğrudan işlem ile bölgesel ve uzun mesafeli yolculuklar.", "Alışveriş ve teslimatları sizin için yapar, istediklerinizi güvenle size getiririm.", "Talebiniz kategorilere uymuyor mı? Yazın, birlikte çözüm bulalım."],
    inquiry: "Talep et",
    contactKicker: "02 / İletişim", contact: "Bir sonraki<br>sürüşe hazır mı?",
    contactText: "Neye ihtiyacınız olduğunu kısaca yazın. Çalışma alanım Hanau ve 30 kilometre çevresidir. Müsaitlik ve teklif hakkında size dönüş yapacağım.",
    form: [["Adınız", "Adınız"], ["Telefon veya e-posta", "Size nasıl ulaşalım?"], "Ne istiyorsunuz?", "İstenen tarih", ["Alış noktası", "Cadde, şehir"], ["Hedef", "Cadde, şehir veya esnek"], ["Mesajınız", "Kişi sayısı, gönderi boyutu, özel durum veya talebiniz..."]],
    options: ["Özel & Şoförlü Yolculuk", "Kurye & Teslimat", "İş Yolculuğu", "Uzun Mesafe & Transfer", "Alışveriş & Temsilcilik", "Özel Sipariş"],
    submit: "Mesaj gönder", success: "Teşekkürler! Talebiniz hazırlandı.", phone: "Telefon"
  },
  en: {
    title: "Baloh Lifer — Personal Driver",
    nav: ["Services", "Contact"], call: "WhatsApp",
    eyebrow: "Personal · Safe · Punctual",
    hero: "Your driver.<br>Every road.<br><span>Every task.</span>",
    heroText: "Personal driving service in Hanau and within a 30-kilometer radius — flexible, discreet and available around the clock.",
    send: "Send request", servicesLink: "Our services",
    meta: [["Hanau", "Service area"], ["100%", "Reliable"], ["30 km", "Radius"]],
    introKicker: "01 / Services", intro: "Mobility and delivery —<br>from one place.",
    introCopy: "More than just A to B: I adapt to your request — private trips, business travel, shopping, accompaniment or individual transport in Hanau and within 30 km.",
    serviceTitles: ["Private & Chauffeur Trips", "Courier & Delivery", "Business Trips", "Long Distance & Transfer", "Shopping & Errands", "Custom Request"],
    serviceTexts: ["Comfortable trips to appointments, events, airports, train stations or a relaxed evening.", "Documents, parcels and goods delivered directly — urgently or outside regular hours.", "Reliable mobility for client meetings, conferences, trade fairs and employee transport.", "Regional and long-distance trips with personal planning and direct handling.", "I handle pickups and shopping and bring your requested items reliably.", "Your request does not fit a category? Describe it and we will find a solution together."],
    inquiry: "Request",
    contactKicker: "02 / Contact", contact: "Ready for your<br>next trip?",
    contactText: "Briefly tell me what you need. My service area includes Hanau and a radius of up to 30 kilometers. I will personally confirm availability and a quote.",
    form: [["Name", "Your name"], ["Phone or email", "How can we reach you?"], "What do you need?", "Preferred date", ["Pickup location", "Street, city"], ["Destination", "Street, city or flexible"], ["Your message", "Number of people, shipment size, special details or your custom request..."]],
    options: ["Private & Chauffeur Trip", "Courier & Delivery", "Business Trip", "Long Distance & Transfer", "Shopping & Errands", "Custom Request"],
    submit: "Send message", success: "Thank you! Your request has been prepared.", phone: "Phone"
  },
  uk: {
    title: "Baloh Lifer — Персональний водій",
    nav: ["Послуги", "Контакти"], call: "WhatsApp",
    eyebrow: "Особисто · Безпечно · Пунктуально",
    hero: "Ваш водій.<br>Будь-яка дорога.<br><span>Будь-яке доручення.</span>",
    heroText: "Персональний водій у Ханау та в радіусі до 30 кілометрів — гнучко, конфіденційно та цілодобово.",
    send: "Надіслати замовлення", servicesLink: "Наші послуги",
    meta: [["Ханау", "Зона роботи"], ["100%", "Надійно"], ["30 км", "Радіус"]],
    introKicker: "01 / Послуги", intro: "Мобільність і доставка —<br>в одному місці.",
    introCopy: "Не просто з пункту А до пункту Б: я адаптуюсь до вашого замовлення — приватні поїздки, ділові поїздки, покупки, супровід чи індивідуальний транспорт у Ханау та в радіусі до 30 км.",
    serviceTitles: ["Приватні поїздки і шофер", "Кур'єр і доставка", "Ділові поїздки", "Дальня поїздка і трансфер", "Покупки і доручення", "Індивідуальне замовлення"],
    serviceTexts: ["Комфортні поїздки на зустрічі, заходи, в аеропорт, на вокзал або для приємного вечора.", "Документи, посилки й товари доставляються напряму — терміново або поза робочими годинами.", "Надійна мобільність для зустрічей з клієнтами, конференцій, виставок і перевезень співробітників.", "Регіональні та далекі поїздки з персональним плануванням і прямим оформленням.", "Я можу забрати покупки або виконати доручення і привезти потрібне вам.", "Ваше прохання не підходить під категорію? Просто опишіть його — ми знайдемо рішення."],
    inquiry: "Замовити",
    contactKicker: "02 / Контакти", contact: "Готові до<br>наступної поїздки?",
    contactText: "Коротко опишіть, що вам потрібно. Зона роботи — Ханау та радіус до 30 кілометрів. Я особисто повідомлю про доступність і пропозицію.",
    form: [["Ім'я", "Ваше ім'я"], ["Телефон або e-mail", "Як з вами зв'язатися?"], "Що вам потрібно?", "Бажана дата", ["Місце відправлення", "Вулиця, місто"], ["Пункт призначення", "Вулиця, місто або гнучко"], ["Повідомлення", "Кількість людей, розмір відправлення, особливості чи індивідуальний запит..."]],
    options: ["Приватна поїздка / шофер", "Кур'єр і доставка", "Ділова поїздка", "Далека поїздка і трансфер", "Покупки і доручення", "Індивідуальне замовлення"],
    submit: "Надіслати повідомлення", success: "Дякуємо! Ваш запит підготовлено.", phone: "Телефон"
  }
};

function applyLanguage(code) {
  const t = translations[code];
  document.documentElement.lang = code;
  document.title = t.title;
  document.querySelectorAll(".nav-links a").forEach((link, i) => link.textContent = t.nav[i]);
  document.querySelector(".nav-cta").textContent = t.call;
  document.querySelector(".eyebrow").textContent = t.eyebrow;
  document.querySelector("#hero-title").innerHTML = t.hero;
  document.querySelector(".hero-text").textContent = t.heroText;
  document.querySelector(".button-light").childNodes[0].textContent = t.send + " ";
  document.querySelector(".text-link").childNodes[0].textContent = t.servicesLink + " ";
  document.querySelectorAll(".hero-meta div").forEach((item, i) => {
    item.querySelector("strong").textContent = t.meta[i][0];
    item.querySelector("span").textContent = t.meta[i][1];
  });
  document.querySelector(".intro .kicker").textContent = t.introKicker;
  document.querySelector(".section-heading h2").innerHTML = t.intro;
  document.querySelector(".intro-copy").textContent = t.introCopy;
  document.querySelectorAll(".service-card").forEach((card, i) => {
    card.querySelector("h3").textContent = t.serviceTitles[i];
    card.querySelector("p").textContent = t.serviceTexts[i];
    card.querySelector("a").childNodes[0].textContent = t.inquiry + " ";
  });
  document.querySelector(".contact .kicker").textContent = t.contactKicker;
  document.querySelector(".contact h2").innerHTML = t.contact;
  document.querySelector(".contact-copy > p:not(.kicker)").textContent = t.contactText;
  document.querySelector(".contact-details a:first-child span").textContent = "WhatsApp";
  const labels = document.querySelectorAll(".contact-form label");
  labels[0].childNodes[0].textContent = t.form[0][0] + "\n";
  labels[0].querySelector("input").placeholder = t.form[0][1];
  labels[1].childNodes[0].textContent = t.form[1][0] + "\n";
  labels[1].querySelector("input").placeholder = t.form[1][1];
  labels[2].childNodes[0].textContent = t.form[2] + "\n";
  labels[3].childNodes[0].textContent = t.form[3] + "\n";
  labels[4].childNodes[0].textContent = t.form[4][0] + "\n";
  labels[4].querySelector("input").placeholder = t.form[4][1];
  labels[5].childNodes[0].textContent = t.form[5][0] + "\n";
  labels[5].querySelector("input").placeholder = t.form[5][1];
  labels[6].childNodes[0].textContent = t.form[6][0] + "\n";
  labels[6].querySelector("textarea").placeholder = t.form[6][1];
  document.querySelectorAll(".contact-form select option").forEach((option, i) => option.textContent = t.options[i]);
  document.querySelector(".contact-form .button").childNodes[0].textContent = t.submit + " ";
  localStorage.setItem("site-language", code);
}

languageSelect.addEventListener("change", () => applyLanguage(languageSelect.value));

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const code = languageSelect.value;
  const data = new FormData(form);
  const message = [
    `${data.get("name")}`,
    `${data.get("contact")}`,
    `${data.get("service")}`,
    `${data.get("date")}`,
    `${data.get("pickup")}`,
    `${data.get("destination")}`,
    `${data.get("message")}`
  ].join("\n");
  status.textContent = translations[code].success;
  window.open(`https://wa.me/380983849817?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  form.reset();
});

const savedLanguage = localStorage.getItem("site-language");
const initialLanguage = savedLanguage && translations[savedLanguage] ? savedLanguage : "de";
languageSelect.value = initialLanguage;
applyLanguage(initialLanguage);