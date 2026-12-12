// Дані портфоліо. Необов’язкові поля можна залишити порожніми.
window.portfolio = {
  profile: {
    name: "Nick43114",
    intro: "",
    bio: "",
    university: "",
    program: "",
    github: "https://github.com/Nick43114",
    telegram: "",
    email: "",
  },

  // Приклад запису про курс: { title: "Назва", detail: "Школа · рік", url: "https://…" }
  courses: [],

  projects: [
    {
      id: "site-1", type: "web", variant: "violet", title: "АвтоПрестиж",
      summary: "Каталог послуг автоелектрика з цінами, тривалістю робіт та онлайн-записом.", task: "", implementation: "Кожна картка містить опис робіт, орієнтовну ціну й тривалість. Кнопка запису відкриває форму з уже вибраною послугою.", result: "",
      stack: ["JavaScript"], demo: "https://nick43114.github.io/STO/", repository: "https://github.com/Nick43114/STO", image: "", imageAlt: "",
    },
    {
      id: "site-2", type: "web", variant: "blue", title: "Світла Усмішка",
      summary: "Сайт стоматології, де пацієнт може вибрати процедуру та час прийому.", task: "", implementation: "На головній сторінці видно найближчий вільний час. Форма запису пропонує дев’ять процедур і показує тривалість кожної.", result: "",
      stack: ["JavaScript"], demo: "https://nick43114.github.io/dental-site/", repository: "https://github.com/Nick43114/dental-site", image: "", imageAlt: "",
    },
    {
      id: "site-3", type: "web", variant: "bronze", title: "AutoGlow Detailing",
      summary: "Сайт студії автодетейлінгу з галереєю робіт та онлайн-записом.", task: "", implementation: "Відвідувач може переглянути роботи студії, порівняти послуги за ціною й тривалістю, а потім вибрати день і час візиту.", result: "",
      stack: ["JavaScript"], demo: "https://nick43114.github.io/detailing/", repository: "https://github.com/Nick43114/detailing", image: "", imageAlt: "",
    },
    {
      id: "bot-1", type: "bot", variant: "teal", title: "Trader",
      summary: "Telegram-помічник для роботи з криптовалютами. Опис бота доступний українською та англійською.", task: "", implementation: "", result: "",
      stack: ["Telegram"], demo: "https://t.me/OPumpDetectorO_bot", repository: "", image: "", imageAlt: "",
    },
    {
      id: "bot-2", type: "bot", variant: "rose", title: "Доставка піци",
      summary: "Бот для піцерії, написаний на Python.", task: "", implementation: "Логіку бота та роботу з базою даних розділено на два модулі. Вихідний код доступний на GitHub.", result: "",
      stack: ["Python"], demo: "", repository: "https://github.com/Nick43114/pizza-delivery-bot", image: "", imageAlt: "",
    },
  ],
};
