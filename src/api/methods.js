// src/api/methods.js
import { apiRequest } from "./request";

export const getAPI = (options) => apiRequest({ ...options, method: "get" });

export const postAPI = (options) => apiRequest({ ...options, method: "post" });

export const putAPI = (options) => apiRequest({ ...options, method: "put" });

export const patchAPI = (options) =>
  apiRequest({ ...options, method: "patch" });

export const deleteAPI = (options) =>
  apiRequest({ ...options, method: "delete" });
