self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('push',event=>{let title='SRC Web Push Test',body='Web Push通知を受信しました';if(event.data){try{const data=event.data.json();title=data.title||title;body=data.body||body;}catch{body=event.data.text()||body;}}event.waitUntil(self.registration.showNotification(title,{body,icon:'./icon-192.png'}));});
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil(self.clients.openWindow(self.registration.scope));});
