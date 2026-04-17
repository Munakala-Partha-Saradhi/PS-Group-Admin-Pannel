// src/utils/apiError.js
export const normalizeApiError = (error) => {
  if (error.response) {
    return {
      message: error.response.data?.message || "Request failed",
      status: error.response.status,
    };
  }

  if (error.request) {
    return {
      message: "Network error. Please try again.",
      status: null,
    };
  }

  return {
    message: error.message || "Unexpected error",
    status: null,
  };
};
