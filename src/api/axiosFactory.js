// src/api/axiosFactory.js
import axios from "axios";
import { fetchAuthSession } from "aws-amplify/auth";

const STAGE = import.meta.env.VITE_STAGE;

const buildUrl = (apiId) =>
  `https://${apiId}.execute-api.ap-south-1.amazonaws.com/${STAGE}`;

export const createApiClient = ({ apiId }) => {
  const client = axios.create({
    baseURL: buildUrl(apiId),
    // timeout,
    headers: {
      "Content-Type": "application/json",
    },
  });

  // // Attach Cognito JWT automatically
  // client.interceptors.request.use(async (config) => {
  //   try {
  //     const session = await fetchAuthSession();
  //     const token = session?.tokens?.idToken?.toString();

  //     if (token) {
  //       config.headers.Authorization = `Bearer ${token}`;
  //     }
  //   } catch {
  //     // user not signed in — ignore
  //   }

  //   return config;
  // });

  client.interceptors.request.use(async (config) => {
    // 🔁 REMOVE content-type for FormData
    if (config.data instanceof FormData) {
      delete config.headers["Content-Type"];
    } else {
      config.headers["Content-Type"] = "application/json";
    }

    try {
      const session = await fetchAuthSession();
      const token = session?.tokens?.idToken?.toString();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch {}

    return config;
  });

  // Handle auth errors globally
  client.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        // Optional: redirect to login or trigger signOut // signOut();
        console.log("Rakesh");
      }
      return Promise.reject(error);
    },
  );

  return client;
};
