// ─── Contact Info ─────────────────────────────────────────────────────────────
export const SUPPORT_EMAIL = "support@psudaan.in";
export const SUPPORT_PHONE = "+916293768829";
export const SUPPORT_PHONE_DISPLAY = "+91 6293 768 829";

// ─── Ticket Categories ────────────────────────────────────────────────────────
export const CATEGORIES = [
  "Property Visits",
  "Payment Queries",
  "Invoice Issues",
  "Other Assistance",
];

// ─── Mock Ticket History (replace with real API data when available) ──────────
export const TICKET_HISTORY = [
  {
    id: "TKT-0042",
    category: "Payment Queries",
    message:
      "Invoice amount mismatch for October month. Amount charged was different from what was agreed.",
    status: "resolved",
    date: "12 Mar 2025",
  },
  {
    id: "TKT-0039",
    category: "Property Visits",
    message:
      "Need rescheduling for site visit at Rajarhat project. Client unavailable on confirmed date.",
    status: "open",
    date: "28 Feb 2025",
  },
  {
    id: "TKT-0031",
    category: "Invoice Issues",
    message:
      "GST certificate not attached in last invoice. Please resend with correct documents.",
    status: "in-progress",
    date: "10 Feb 2025",
  },
];

// ─── Ticket Status Badge Config ───────────────────────────────────────────────
export const STATUS_CONFIG = {
  resolved: {
    label: "Resolved",
    bg: "bg-green-100",
    text: "text-green-700",
    dot: "bg-green-500",
  },
  open: {
    label: "Open",
    bg: "bg-blue-100",
    text: "text-blue-700",
    dot: "bg-blue-500",
  },
  "in-progress": {
    label: "In Progress",
    bg: "bg-yellow-100",
    text: "text-yellow-700",
    dot: "bg-yellow-500",
  },
};