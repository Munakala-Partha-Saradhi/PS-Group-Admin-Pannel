// Admin Document Service — full CRUD (MOCKED FOR NOW)
import { api } from "../api/client";
import { getAPI, postAPI, putAPI, deleteAPI } from "../api/methods";

// ─── MOCK DATA ───────────────────────────────────────────────────────────────
let MOCK_DOCS = [
  { id: "1", title: "PS Panache Brochure", category: "marketing", file_size: "4.2 MB", created_at: "2024-01-10T10:00:00Z" },
  { id: "2", title: "Channel Partner Agreement Template", category: "legal", file_size: "1.1 MB", created_at: "2024-02-15T12:30:00Z" },
  { id: "3", title: "Brokerage Payout Policy Q1 2025", category: "brokerage", file_size: "0.8 MB", created_at: "2024-12-01T09:00:00Z" },
  { id: "4", title: "Sales Training Deck", category: "training", file_size: "12.5 MB", created_at: "2024-05-20T14:15:00Z" },
  { id: "5", title: "General FAQ for Customers", category: "faq", file_size: "0.4 MB", created_at: "2024-06-11T16:45:00Z" },
];

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const fetchDocuments = async (params = {}) => {
  await delay(600);
  return MOCK_DOCS;
  // return getAPI({ client: api.document, endPoint: "/documents", params });
};

export const fetchDocumentById = async (id) => {
  await delay(400);
  return MOCK_DOCS.find(d => d.id === id) || null;
  // return getAPI({ client: api.document, endPoint: `/documents/${id}` });
};

export const createDocument = async (data) => {
  await delay(800);
  // data is FormData, extract for mock
  const newDoc = { 
    id: Date.now().toString(), 
    title: data.get("title") || "New Document", 
    category: data.get("category") || "marketing", 
    file_size: "1.0 MB", 
    created_at: new Date().toISOString() 
  };
  MOCK_DOCS.push(newDoc);
  return newDoc;
  // return postAPI({ client: api.document, endPoint: "/documents", data });
};

export const updateDocument = async (id, data) => {
  await delay(800);
  return { success: true };
  // return putAPI({ client: api.document, endPoint: `/documents/${id}`, data });
};

export const deleteDocument = async (id) => {
  await delay(600);
  MOCK_DOCS = MOCK_DOCS.filter(d => d.id !== id);
  return { success: true };
  // return deleteAPI({ client: api.document, endPoint: `/documents/${id}` });
};
