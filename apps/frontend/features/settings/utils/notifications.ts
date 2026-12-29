const STORAGE_KEY = "jobxpa_push_enabled";

export function isPushSupported(): boolean {
  return typeof window !== "undefined" && "Notification" in window;
}

export function getNotificationPermission(): NotificationPermission | "unsupported" {
  if (!isPushSupported()) return "unsupported";
  return Notification.permission;
}

export function isPushEnabledLocally(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(STORAGE_KEY) === "true";
}

export function setPushEnabledLocally(enabled: boolean): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, String(enabled));
}

export async function requestPushPermission(): Promise<NotificationPermission | "unsupported"> {
  if (!isPushSupported()) return "unsupported";
  const permission = await Notification.requestPermission();
  setPushEnabledLocally(permission === "granted");
  return permission;
}

export function sendBrowserNotification(title: string, body: string): boolean {
  if (!isPushSupported() || Notification.permission !== "granted") {
    return false;
  }
  try {
    new Notification(title, {
      body,
      icon: "/brand/jobxpa-icon-light.svg",
      badge: "/brand/jobxpa-icon-light.svg",
    });
    return true;
  } catch {
    return false;
  }
}
