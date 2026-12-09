/* Настройки сайта. Заполните ОДИН раз и загрузите в GitHub вместе с остальными файлами. */
self.CRM_CONFIG={
  /* Адрес веб-приложения Apps Script (Развёртывание → Веб-приложение → URL, заканчивается на /exec) */
  API: "https://script.google.com/macros/s/AKfycbxoFxp7PpYEf9n-LP1uIe-igkM6eR-XS3tW5CMNcG5dssLpa5it_aekq4jMS8ChMMDV/exec",

  /* Push-уведомления. Если не нужны — оставьте как есть, всё остальное будет работать.
     Данные берутся в консоли Firebase: Параметры проекта → Общие → Ваши приложения (веб) → «Конфигурация SDK». */
  FIREBASE: {
     apiKey: "AIzaSyApBcbqL3_s7CW0CSLy-rVdXifM2LWnMKU",
  authDomain: "crmrbb22.firebaseapp.com",
  projectId: "crmrbb22",
  storageBucket: "crmrbb22.firebasestorage.app",
  messagingSenderId: "257990686439",
  appId: "1:257990686439:web:2fc4eb17833d47ab2f9442",
  measurementId: "G-7M0ER2CSVM"
  },
  /* Firebase → Параметры проекта → Cloud Messaging → Веб-конфигурация → «Пара ключей» (публичный ключ VAPID) */
  VAPID: "BNZ8kp9b9tsqi6qTKuGMPA7n3u8dTCnVpHqSvzrKgn_fadF9WO8a7zxZ8Mge2ROdw2gzsKcz1-OHPQm9MvRuhzc"
};
