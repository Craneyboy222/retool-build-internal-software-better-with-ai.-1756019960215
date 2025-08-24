import { useState } from 'react';

const useNotification = () => {
  const [permission, setPermission] = useState<NotificationPermission>(() => Notification.permission);

  const requestPermission = async () => {
    if (permission !== 'default') return;
    const result = await Notification.requestPermission();
    setPermission(result);
  };

  const notify = (title: string, options?: NotificationOptions) => {
    if (permission === 'granted') {
      new Notification(title, options);
    }
  };

  return { requestPermission, notify };
};

export default useNotification;