import { amenitiesIcons } from "./amenitiesConfig";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
export const filterImage = (category) => {
  return (
    amenitiesIcons.find(
      (icon) => icon?.category?.toLowerCase() === category?.toLowerCase(),
    ) || amenitiesIcons[0]
  );
};

export function formatDateTime(dateStr, options = {}) {
  if (!dateStr) return "";

  const { variant = "default" } = options;

  // Support both "YYYY-MM-DD HH:mm:ss" and ISO
  const dateObj = new Date(
    dateStr.includes("T") ? dateStr : dateStr.replace(" ", "T"),
  );

  // ----------------------------
  // DEFAULT FORMAT (UNCHANGED)
  // "01 Aug 2026 | 6:25 AM"
  // ----------------------------
  if (variant === "default") {
    const datePart = dateObj.toLocaleDateString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    const timePart = dateObj.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    return `${datePart} | ${timePart}`;
  }

  // ----------------------------
  // VISIT FORMAT
  // { dayLabel: "Today", time: "6:25 AM" }
  // ----------------------------
  if (variant === "visit") {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);

    const isToday = dateObj.toDateString() === today.toDateString();
    const isTomorrow = dateObj.toDateString() === tomorrow.toDateString();

    const dayLabel = isToday
      ? "Today"
      : isTomorrow
        ? "Tomorrow"
        : dateObj.toLocaleDateString("en-US", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          });

    const time = dateObj.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    return { dayLabel, time };
  }

  return "";
}

export const getInitials = (fullName = "") => {
  if (!fullName || typeof fullName !== "string") return "";

  const parts = fullName.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) return "";

  if (parts.length === 1) {
    return parts[0][0]?.toUpperCase() || "";
  }

  if (parts.length >= 3) {
    return `${parts[0][0]}${parts[2][0]}`.toUpperCase();
  }

  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
};

export const formatToIndianCurrency = (num) => {
  if (num >= 10000000) {
    return `₹ ${(num / 10000000).toFixed(1)} Cr`;
  }
  if (num >= 100000) {
    return `₹ ${(num / 100000).toFixed(1)} L`;
  }
  return `₹ ${num.toLocaleString("en-IN")}`;
};

export const handleDownloadSample = (file, fileName) => {
  const link = document.createElement("a");
  link.href = file;
  link.download = fileName;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Convert a remote URL → base64 data URL via a fetch proxy approach
export const fetchImageAsBase64 = async (url) => {
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null; // fallback: return null if fetch fails
  }
};

// ── Filter utility ────────────────────────────────────────────
// 1. Only show bookings with opportunity_status === "Agreement executed"
// 2. Search by client_email OR client_mobile (not name)
export const filterBookings = (bookings, search) => {
  const term = search.trim().toLowerCase();
  return bookings.filter((b) => {
    if (b.opportunity_status !== "Agreement executed") return false;
    if (!term) return true;
    return (
      b.client_email?.toLowerCase().includes(term) ||
      b.client_mobile?.toLowerCase().includes(term)
    );
  });
};

// Read a File as base64 data URI
const fileToBase64 = (file) =>
  new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = (e) => resolve(e.target.result);
    r.onerror = () => reject(new Error("FileReader failed"));
    r.readAsDataURL(file);
  });

// Render first page of a PDF File → base64 JPEG using pdf.js
const pdfToImageBase64 = async (file) => {
  // pdf.js must be available globally (loaded via CDN) or imported
  const pdfjsLib = window["pdfjs-dist/build/pdf"];

  if (!pdfjsLib) {
    // pdf.js not available — return a simple placeholder base64 PNG
    return generatePdfPlaceholder();
  }

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const page = await pdf.getPage(1);

  const viewport = page.getViewport({ scale: 1.5 });
  const canvas = document.createElement("canvas");
  canvas.width = viewport.width;
  canvas.height = viewport.height;

  await page.render({
    canvasContext: canvas.getContext("2d"),
    viewport,
  }).promise;

  return canvas.toDataURL("image/jpeg", 0.9);
};

// Fallback: a tiny grey placeholder with "PDF" text
const generatePdfPlaceholder = () => {
  const canvas = document.createElement("canvas");
  canvas.width = 110;
  canvas.height = 130;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#f3f4f6";
  ctx.fillRect(0, 0, 110, 130);
  ctx.strokeStyle = "#d1d5db";
  ctx.strokeRect(1, 1, 108, 128);

  ctx.fillStyle = "#6b7280";
  ctx.font = "bold 16px Arial";
  ctx.textAlign = "center";
  ctx.fillText("PDF", 55, 60);

  ctx.font = "10px Arial";
  ctx.fillText("Document", 55, 80);
  ctx.fillText("Uploaded", 55, 95);

  return canvas.toDataURL("image/png");
};

/**
 * Resolves a File to a base64 string suitable for use in <img> tags.
 *
 * - null / undefined  → null
 * - image/* files     → base64 via FileReader (direct)
 * - application/pdf   → first page rendered as JPEG via pdf.js,
 *                       or a placeholder if pdf.js is unavailable
 */
export const resolveImage = async (file) => {
  if (!file) return null;

  if (file.type.startsWith("image/")) {
    return fileToBase64(file);
  }

  if (file.type === "application/pdf") {
    return pdfToImageBase64(file);
  }

  // Unknown type — return null
  return null;
};

// ── Name se color generate karo ──────────────────────────────────────────
export const getAvatarColor = (name = "") => {
  const colors = [
    "bg-violet-500",
    "bg-blue-500",
    "bg-emerald-500",
    "bg-orange-500",
    "bg-pink-500",
    "bg-teal-500",
    "bg-rose-500",
    "bg-indigo-500",
    "bg-amber-500",
    "bg-cyan-500",
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
};

export const downloadFile = (filePath, fileName) => {
  const link = document.createElement("a");
  link.href = filePath;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const parsePrice = (priceStr) => {
  if (!priceStr) return null;
  const match = priceStr.match(/[\d.]+/);
  if (!match) return null;
  const num = parseFloat(match[0]);
  if (/lac|lakh|lacs|\bL\b/i.test(priceStr)) return num / 100;
  return num;
};

export const getFYRange = (fy) => {
  if (fy === "All Time") return null;
  const [startYear, endYear] = fy.split("-").map(Number);
  return {
    start: new Date(`${startYear}-04-01T00:00:00`),
    end: new Date(`${endYear}-03-31T23:59:59`),
  };
};
