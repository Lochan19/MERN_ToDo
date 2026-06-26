export function getErrorMessage(err) {
  if (err.response?.data?.errorMessage) {
    return err.response.data.errorMessage;
  }

  if (!err.response) {
    return "Cannot connect to the server. Start the backend with: npm run dev (in the server folder).";
  }

  return err.message || "Something went wrong!";
}
