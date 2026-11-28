// Turns an Axios error into a message a person can act on.
export function getErrorMessage(error, fallback = 'Something went wrong. Try again.') {
  if (!error.response) {
    return 'Cannot reach the server. Check that the backend is running.';
  }
  const data = error.response.data;
  if (typeof data === 'string' && data.trim()) return data;
  return data?.message || data?.error || fallback;
}
