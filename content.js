// Данные портфолио. Пустые поля скрываются или обозначаются как незаполненные.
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

  // Когда появится курс: { title: "Название", detail: "Школа · год", url: "https://…" }
  courses: [],

  projects: [
    {
      id: "site-1", type: "web", variant: "violet", title: "АвтоПрестиж",
      summary: "Каталог услуг автоэлектрика с ценами, длительностью работ и переходом к записи.", task: "", implementation: "Из карточки диагностики или ремонта посетитель переходит к записи на выбранную услугу.", result: "",
      stack: ["JavaScript"], demo: "https://nick43114.github.io/STO/", repository: "https://github.com/Nick43114/STO", image: "", imageAlt: "",
    },
    {
      id: "site-2", type: "web", variant: "blue", title: "Світла Усмішка",
      summary: "Сайт стоматологии с выбором процедуры и времени приёма.", task: "", implementation: "На главной виден ближайший свободный час. В форме записи посетитель выбирает одну из девяти процедур и видит её длительность.", result: "",
      stack: ["JavaScript"], demo: "https://nick43114.github.io/dental-site/", repository: "https://github.com/Nick43114/dental-site", image: "", imageAlt: "",
    },
    {
      id: "site-3", type: "web", variant: "bronze", title: "AutoGlow Detailing",
      summary: "Сайт детейлинг-студии с галереей работ и пошаговой записью.", task: "", implementation: "В каталоге можно сравнить стоимость и длительность услуг, посмотреть работы студии и перейти к выбору дня и времени.", result: "",
      stack: ["JavaScript"], demo: "https://nick43114.github.io/detailing/", repository: "https://github.com/Nick43114/detailing", image: "", imageAlt: "",
    },
    {
      id: "bot-1", type: "bot", variant: "teal", title: "Trader",
      summary: "Криптовалютный помощник в Telegram с описанием на украинском и английском.", task: "", implementation: "", result: "",
      stack: ["Telegram"], demo: "https://t.me/OPumpDetectorO_bot", repository: "", image: "", imageAlt: "",
    },
    {
      id: "bot-2", type: "bot", variant: "rose", title: "Доставка пиццы",
      summary: "Telegram-бот для пиццерии на Python.", task: "", implementation: "Код бота и модуль работы с базой данных вынесены в отдельные файлы. Исходники доступны на GitHub.", result: "",
      stack: ["Python"], demo: "", repository: "https://github.com/Nick43114/pizza-delivery-bot", image: "", imageAlt: "",
    },
  ],
};
