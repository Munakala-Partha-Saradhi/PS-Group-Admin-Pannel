import {
  Star,
  TrendingUp,
  TrendingDown,
  ArrowUpNarrowWide,
} from "lucide-react";

export const BUDGET_OPTIONS = [
  "All",
  "Price on Request",
  "Under 2 Cr",
  "2 Cr – 4 Cr",
  "4 Cr – 6 Cr",
  "Above 6 Cr",
];

export const STATUS_OPTIONS = [
  "All",
  "Under Construction",
  "Ready to Move",
  "Ready to Live",
];

export const LOCATION_OPTIONS = [
  "North Kolkata",
  "South Kolkata",
  "East Kolkata",
  "Central Kolkata",
  "Howrah",
];

export const PROPERTY_TYPE_OPTIONS = [
  "All",
  "Residential",
  "Commercial",
  "Industrial",
];

export const SORT_OPTIONS = [
  { value: "relevance", label: "Relevance (Default)", icon: Star },
  { value: "newest", label: "Newest Listings", icon: ArrowUpNarrowWide },
  { value: "price_asc", label: "Price: Low to High", icon: TrendingUp },
  { value: "price_desc", label: "Price: High to Low", icon: TrendingDown },
];
