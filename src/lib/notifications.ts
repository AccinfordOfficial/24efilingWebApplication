
export const requestNotificationPermission = async () => {
  if (!("Notification" in window)) {
    console.error("This browser does not support desktop notification");
    return false;
  }

  if (Notification.permission === "granted") {
    return true;
  }

  if (Notification.permission !== "denied") {
    const permission = await Notification.requestPermission();
    return permission === "granted";
  }

  return false;
};

export const showWebNotification = (title: string, options?: NotificationOptions & { link?: string }) => {
  if (!("Notification" in window) || Notification.permission !== "granted") {
    return;
  }

  const notification = new Notification(title, {
    icon: "/favicon.png", // Use the project's favicon
    ...options,
  });

  if (options?.link) {
    notification.onclick = (e) => {
      e.preventDefault();
      window.focus();
      if (options.link) {
        window.location.href = options.link;
      }
      notification.close();
    };
  }
};
