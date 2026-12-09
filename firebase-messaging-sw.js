/* Service worker для push-уведомлений (Firebase Cloud Messaging). Не редактируется. */
importScripts("config.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");
if (self.CRM_CONFIG && self.CRM_CONFIG.FIREBASE && self.CRM_CONFIG.FIREBASE.apiKey) {
  firebase.initializeApp(self.CRM_CONFIG.FIREBASE);
  const messaging = firebase.messaging();   // сообщения с полем notification показывает сам браузер; клик открывает ссылку из сообщения
  messaging.onBackgroundMessage(function () {});
}
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
