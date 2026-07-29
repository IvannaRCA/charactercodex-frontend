export function extractErrorMessage(err, fallback) {
  const message = err.response?.data?.message;

  if (Array.isArray(message) && message.length > 0) {
    return message[0];
  }

  if (typeof message === "string" && message.trim().length > 0) {
    return message;
  }

  return fallback;
}