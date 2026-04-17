const reraModules = import.meta.glob(
  "../../../assets/realEstateRelatedGuidelines/*.pdf",
  { eager: true },
);

const faqModules = import.meta.glob(
  "../../../assets/projectFaqOnePager/*.pdf",
  {
    eager: true,
  },
);

export const RERA_PDFS = Object.entries(reraModules).map(([path, mod], i) => ({
  id: i + 1,
  name: path.split("/").pop(),
  url: mod.default,
  size: "—",
  date: "2025",
}));

export const PROJECT_FAQ_PDFS = Object.entries(faqModules).map(
  ([path, mod], i) => ({
    id: i + 1,
    name: path.split("/").pop(),
    url: mod.default,
    size: "—",
    date: "2025",
  }),
);
