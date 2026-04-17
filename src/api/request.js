// src/api/request.js
import { normalizeApiError } from "../utils/apiError";

/**
 * Common API request handler
 */
export const apiRequest = async ({
  client,
  method = "get",
  endPoint,
  data,
  params,
  signal,
  onSuccess,
  onError,
}) => {
  try {
    const response = await client({
      method,
      url: endPoint,
      data,
      params,
      signal,
    });

    onSuccess?.(response?.data);
    return response?.data;
  } catch (error) {
    // Ignore aborted requests
    if (error.name === "CanceledError") return;

    console.log(error);

    const normalizedError = normalizeApiError(error);
    onError?.(normalizedError);
    throw normalizedError;
  }
};
