importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyDb336sI_MYWED6w6RiuE7i3gob2v1HDrI",
  authDomain: "tu-taxi-seguro-b1abd.firebaseapp.com",
  projectId: "tu-taxi-seguro-b1abd",
  storageBucket: "tu-taxi-seguro-b1abd.firebasestorage.app",
  messagingSenderId: "929137001602",
  appId: "1:929137001602:web:489b714d1f563abe15209b"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  const n = payload.notification || {};
  const d = payload.data || {};
  self.registration.showNotification(n.title || d.title || 'Tu Taxi Seguro', {
    body: n.body || d.body || '',
    icon: 'icono.png',
    data: { url: d.url || './' }
  });
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil(clients.openWindow(url));
});
