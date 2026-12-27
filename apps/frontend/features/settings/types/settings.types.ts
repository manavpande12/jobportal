export type DeviceType = "DESKTOP" | "MOBILE" | "TABLET" | "UNKNOWN";

export type SessionResponse = {
  sessionId: string;
  browser: string | null;
  operatingSystem: string | null;
  deviceName: string | null;
  deviceType: DeviceType | null;
  ipAddress: string | null;
  createdAt: string | null;
  lastUsedAt: string | null;
  expiryDate: string | null;
  current: boolean;
};

export type ChangePasswordRequest = {
  currentPassword: string;
  newPassword: string;
};

export type SettingTabId = "appearance" | "notifications" | "sessions" | "security" | "account";
