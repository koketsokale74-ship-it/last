

importScripts('https://www.gstatic.com/firebasejs/13.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/13.0.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyDmrVopgBOwv2or5ISaYRtq-c8RvUHvuHg",
  authDomain: "gramite-79782.firebaseapp.com",
  projectId: "gramite-79782",
  storageBucket: "gramite-79782.firebasestorage.app",
  messagingSenderId: "693736337572",
  appId: "1:693736337572:web:48873d287b4e0da6123631",
  measurementId: "G-TJHGX8BV6V"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.data?.title || "Gramite";

  self.registration.showNotification(title, {
    body: payload.data?.body || "You have a new notification.",
    icon: "/favicon.png",
    badge: "/favicon.png",
    vibrate: [200, 100, 200],
    data: {
      url: payload.data?.url || "/"
    }
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const targetUrl = new URL(
    event.notification.data?.url || "/",
    self.location.origin
  ).href;

  event.waitUntil(
    clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then((windows) => {
      for (const windowClient of windows) {
        if (windowClient.url.startsWith(self.location.origin)) {
          windowClient.navigate(targetUrl);
          return windowClient.focus();
        }
      }

      return clients.openWindow(targetUrl);
    })
  );
});
