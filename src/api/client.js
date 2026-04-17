// src/api/client.js — Admin Panel API clients
import { createApiClient } from "./axiosFactory";

export const api = {
  project: createApiClient({ apiId: import.meta.env.VITE_PROJECT_API_ID }),
  event: createApiClient({ apiId: import.meta.env.VITE_EVENT_API_ID }),
  document: createApiClient({ apiId: import.meta.env.VITE_DOCUMENT_API_ID }),
  scheme: createApiClient({ apiId: import.meta.env.VITE_SCHEME_API_ID }),
  upload: createApiClient({ apiId: import.meta.env.VITE_UPLOAD_API_ID }),
  analytics: createApiClient({ apiId: import.meta.env.VITE_ANALYTICS_API_ID }),
};
