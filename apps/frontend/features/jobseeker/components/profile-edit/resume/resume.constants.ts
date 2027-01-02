export const MAX_RESUME_SIZE_KB = 500;
export const MAX_RESUME_SIZE_BYTES = MAX_RESUME_SIZE_KB * 1024;

export function validateResumePdf(file: File): string | null {
  const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  if (!isPdf) {
    return "Only PDF files are allowed.";
  }
  if (file.size > MAX_RESUME_SIZE_BYTES) {
    return `File size must be ${MAX_RESUME_SIZE_KB} KB or less.`;
  }
  return null;
}

export function formatFileSizeKb(bytes: number): string {
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}
