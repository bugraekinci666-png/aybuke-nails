self.addEventListener('push', function(event) {
  let data = { title: 'AYBÜKE NAILS ART', body: 'Yeni bir randevu bildiriminiz var!' };
  try {
    if (event.data) data = event.data.json();
  } catch (e) {}
  event.waitUntil(
    self.registration.showNotification(data.title || 'AYBÜKE NAILS ART', {
      body: data.body || '',
      tag: 'aybuke-appointment'
    })
  );
});
self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  event.waitUntil(clients.openWindow('/'));
});