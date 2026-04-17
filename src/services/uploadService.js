// Admin Upload Service (MOCKED)
import { api } from "../api/client";
import { postAPI } from "../api/methods";

export const uploadFile = async (data) => {
  await new Promise(res => setTimeout(res, 800));
  return { success: true, url: "https://example.com/mock-upload.pdf" }; // Mocked response
  // return postAPI({ client: api.upload, endPoint: "/upload", data });
};
