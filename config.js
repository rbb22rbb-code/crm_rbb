/* Настройки сайта. Заполните ОДИН раз и загрузите в GitHub вместе с остальными файлами. */
self.CRM_CONFIG={
  /* Адрес веб-приложения Apps Script (Развёртывание → Веб-приложение → URL, заканчивается на /exec) */
  API: "https://script.google.com/macros/s/AKfycbxoFxp7PpYEf9n-LP1uIe-igkM6eR-XS3tW5CMNcG5dssLpa5it_aekq4jMS8ChMMDV/exec",

  /* Push-уведомления. Если не нужны — оставьте как есть, всё остальное будет работать.
     Данные берутся в консоли Firebase: Параметры проекта → Общие → Ваши приложения (веб) → «Конфигурация SDK». */
  FIREBASE: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    messagingSenderId: "",
    appId: ""
  },
  /* Firebase → Параметры проекта → Cloud Messaging → Веб-конфигурация → «Пара ключей» (публичный ключ VAPID) */
  VAPID: ""
};
