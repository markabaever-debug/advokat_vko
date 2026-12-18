// Подписи общих компонентов на двух языках. Переводы — строго по docs/glossary-ru-kz.md
// (сверено адвокатом 06.11.2026). Тексты страниц переведены прямо в их файлах
// (app/(ru)/… — русские, app/(kz)/… — казахские); здесь — только повторяющиеся элементы
// интерфейса, которые живут внутри общих компонентов.
export type Lang = "ru" | "kk";

type Strings = {
  call: string;
  whatsapp: string;
  writeWhatsapp: string;
  waChoiceTitle: string;
  waChoiceClose: string;
  waChoices: { label: string; text: string }[];
  home: string;
  faq: string;
  faqShort: string;
  cookieBefore: string;
  cookieLink: string;
  cookieAfter: string;
  cookieDialog: string;
  accept: string;
  decline: string;
  cookieSettings: string;
  docsHint: string;
  docTitles: { license: string; insurance: string; cert: string };
  modalHint: string;
  modalBack: string;
  modalNext: string;
  modalOpenPdf: string;
  modalClose: string;
};

export const ui: Record<Lang, Strings> = {
  ru: {
    call: "Позвонить",
    whatsapp: "WhatsApp",
    writeWhatsapp: "Написать в WhatsApp",
    waChoiceTitle: "По какому делу вопрос?",
    waChoiceClose: "Закрыть",
    waChoices: [
      { label: "Уголовное дело", text: "Здравствуйте, Ерлан Бапашевич! Вопрос по уголовному делу." },
      { label: "Гражданское дело", text: "Здравствуйте, Ерлан Бапашевич! Вопрос по гражданскому делу." },
      { label: "Административное дело", text: "Здравствуйте, Ерлан Бапашевич! Вопрос по административному делу." },
      { label: "Другое / не знаю", text: "Здравствуйте, Ерлан Бапашевич! Хочу получить консультацию." },
    ],
    home: "На главную",
    faq: "Вопросы и ответы",
    faqShort: "Вопросы",
    cookieBefore:
      "После вашего согласия сайт использует файлы cookie и сервисы Google (Google Analytics и Google Реклама) для оценки посещаемости; данные этих сервисов обрабатываются на серверах за пределами Республики Казахстан. Базовая анонимная статистика посещений (Vercel) собирается без файлов cookie. Подробнее — в ",
    cookieLink: "политике конфиденциальности",
    cookieAfter: ".",
    cookieDialog: "Уведомление об аналитике и файлах cookie",
    accept: "Принять",
    decline: "Отклонить",
    cookieSettings: "Настройки cookie",
    docsHint:
      "Нажмите на документ для просмотра. В окне просмотра: ← → (листание), Esc (закрыть).",
    docTitles: {
      license: "Лицензия на занятие адвокатской деятельностью",
      insurance: "Страхование адвокатской деятельности",
      cert: "Повышение квалификации",
    },
    modalHint: "← → листать • Esc закрыть",
    modalBack: "← Назад",
    modalNext: "Вперёд →",
    modalOpenPdf: "Открыть PDF",
    modalClose: "✕ Закрыть",
  },
  kk: {
    call: "Қоңырау шалу",
    whatsapp: "WhatsApp",
    writeWhatsapp: "WhatsApp-қа жазу",
    waChoiceTitle: "Қандай іс бойынша сұрақ?",
    waChoiceClose: "Жабу",
    waChoices: [
      { label: "Қылмыстық іс", text: "Сәлеметсіз бе, Ерлан Бапашевич! Қылмыстық іс бойынша сұрағым бар." },
      { label: "Азаматтық іс", text: "Сәлеметсіз бе, Ерлан Бапашевич! Азаматтық іс бойынша сұрағым бар." },
      { label: "Әкімшілік іс", text: "Сәлеметсіз бе, Ерлан Бапашевич! Әкімшілік іс бойынша сұрағым бар." },
      { label: "Басқа / білмеймін", text: "Сәлеметсіз бе, Ерлан Бапашевич! Консультация алғым келеді." },
    ],
    home: "Басты бетке",
    faq: "Сұрақтар мен жауаптар",
    faqShort: "Сұрақтар",
    cookieBefore:
      "Сіздің келісіміңізден кейін сайт келуді бағалау үшін cookie файлдарын және Google қызметтерін (Google Analytics және Google Ads) пайдаланады; осы қызметтердің деректері Қазақстан Республикасынан тыс серверлерде өңделеді. Базалық анонимді келу статистикасы (Vercel) cookie файлдарынсыз жиналады. Толығырақ — ",
    cookieLink: "құпиялылық саясатында",
    cookieAfter: ".",
    cookieDialog: "Аналитика және cookie файлдары туралы хабарлама",
    accept: "Қабылдау",
    decline: "Бас тарту",
    cookieSettings: "cookie баптаулары",
    docsHint:
      "Құжатты қарау үшін оны басыңыз. Қарау терезесінде: ← → (парақтау), Esc (жабу).",
    docTitles: {
      license: "Адвокаттық қызметпен айналысуға лицензия",
      insurance: "Адвокаттық қызметті сақтандыру",
      cert: "Біліктілікті арттыру",
    },
    modalHint: "← → парақтау • Esc жабу",
    modalBack: "← Артқа",
    modalNext: "Алға →",
    modalOpenPdf: "PDF ашу",
    modalClose: "✕ Жабу",
  },
};
