export const toMinioProxy = (url?: string) =>
  url ? url.replace(/^https?:\/\/(localhost|127\.0\.0\.1):9000/, "/minio") : "";
