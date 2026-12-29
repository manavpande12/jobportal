export const showFormError = (obj: unknown): string | undefined => {
  if (!obj || typeof obj !== "object") return;
  if ("message" in obj && typeof obj.message === "string") {
    return obj.message;
  }
  for (const value of Object.values(obj)) {
    const message = showFormError(value);
    if (message) return message;
  }
};
