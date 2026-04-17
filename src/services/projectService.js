// Admin Project Service — full CRUD (MOCKED FOR NOW)
import { api } from "../api/client";
import { getAPI, postAPI, putAPI, deleteAPI } from "../api/methods";

// ─── HIGH QUALITY MOCK DATA ───────────────────────────────────────────────────
let MOCK_PROJECTS = [
  {
    id: "1",
    record_id: "a01S2000003OhAIIA0",
    name: "Sansara",
    overview: "Discover Sansara, the tallest riverfront luxury residences on the banks of the Ganges. The first of its kind in Howrah where every home is thoughtfully designed to be east-facing, offering stunning river views. With the iconic Howrah Bridge as its backdrop, it blends nature, family-friendly spaces, and community living. Here, luxury and simplicity come together to create a peaceful retreat for those who appreciate the finer things in life.\n\nIt's more than a place to live. It's a world of its own.\n\nA world where every detail is crafted for comfort and joy. From a neighbourhood mall for everyday conveniences to a sports area for champions, from a culinary retreat by the water to the temple and ghat offering a sacred riverfront experience, from a private jetty and serene water features to lush landscaped spaces, Sansara is designed for the life you aspire to. Here, every day begins and ends with the calm beauty of the Ganges. Seamlessly designed and elegantly curated, Sansara is where the river's rhythm sets the pace for a life well-lived. It is a world built to celebrate life, where fulfillment meets desire and serenity meets vibrance.",
    pricing: {
      units: [
        {
          price_range: "Rs. 3.30 Cr - 3.69 Cr",
          configuration: "3BHK",
          configuration_images: [
            { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/unit_plan/001_UnitPlan_3BHKUnitA.jfif", label: "3 BHK - Unit A", sort_order: 1 },
            { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/unit_plan/002_UnitPlan_3BHKUnitC.jfif", label: "3 BHK - Unit C", sort_order: 2 }
          ]
        },
        {
          price_range: "Rs. 4.19 Cr - 4.59 Cr",
          configuration: "4BHK",
          configuration_images: [
            { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/unit_plan/003_UnitPlan_4BHKUnitB.jfif", label: "4 BHK - Unit B", sort_order: 3 },
            { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/unit_plan/004_UnitPlan_4BHKUnitD.jfif", label: "4 BHK - Unit D", sort_order: 4 }
          ]
        },
        {
          price_range: "Rs. 4.32 Cr - 4.73 Cr",
          configuration: "4.5BHK",
          configuration_images: []
        },
        {
          price_range: "Rs. 6.56 Cr",
          configuration: "5BHK Duplex",
          configuration_images: [
            { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/unit_plan/005_UnitPlan_5BHKDuplexUnitC-Lower.jfif", label: "5 BHK Duplex - Unit C (Lower)", sort_order: 5 },
            { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/unit_plan/006_UnitPlan_5BHKDuplexUnitC-Tower2-Lower.jfif", label: "5 BHK Duplex - Unit C (Lower)", sort_order: 6 },
            { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/unit_plan/007_UnitPlan_5BHKDuplexUnitC-Upper.jfif", label: "5 BHK Duplex - Unit C (Upper)", sort_order: 7 }
          ]
        }
      ]
    },
    amenities: {
      amenities: [
        { Category: "Podium", sort_order: 1, items: ["Parents Deck", "Floating Deck", "Pool Deck", "Alfresco Dining", "Private Garden Sitting", "Event Lawn and Sculpture", "Amphitheatre", "Observatory with Telescope Corner", "Café", "Family Lounge"] },
        { Category: "Boulevard", sort_order: 2, items: ["Ghats", "Observatory Deck / Pier", "Cabanas"] },
        { Category: "Other Indoor Amenities (Podium Level)", sort_order: 3, items: ["Female Wellness Center", "Kids Play Room and Mini Library", "Indoor Games Room", "Multi Purpose Hall", "Gymnasium and Yoga", "Library, Cards Room and Co-working Space", "Male Wellness Center"] },
        { Category: "Sports Arena", sort_order: 4, items: ["Tennis Court", "Badminton Court", "Basketball Court", "Pickleball Court", "Volleyball Court", "Indoor games including table tennis, pool and board games", "Outdoor Obstacle Course"] },
        { Category: "Green Therapy", sort_order: 5, items: ["The Meadow (Reflexology Path)", "The Grotto (Butterfly Garden)", "The Nest (Feature Pavilion)", "The Willow Grove (Herb Garden)", "The Forest (Nature Trail)", "Stepped Garden", "The Orchard (Theme Garden)", "Garden Courtyard (Senior Recreation Area)", "Open Lawn"] },
        { Category: "Blue Therapy", sort_order: 6, items: ["The River (Infinity Edge Pool)", "The Lake (Reflective Pond)", "The Cliff (Plunge Pool)", "The Lagoon (Quiet Pool)"] },
        { Category: "Health & Fitness", sort_order: 7, items: ["Yoga Lawn", "Jogging Path", "Outdoor Fitness Station", "Bicycle Lane", "Fitness Trail / Obstacle Course", "Meditation Zone"] },
        { Category: "Kids", sort_order: 8, items: ["Kids Pool", "Water Slide", "Percussion Park"] },
        { Category: "Green Features", sort_order: 9, items: ["Central vertical water distribution system", "Grid-tie solar power generation for common areas", "Electric vehicle charging points in parking", "Use of solar power to reduce monthly electricity consumption", "Driveway lights with timers"] },
        { Category: "Safety and Security", sort_order: 10, items: ["Boom barriers at premises entrances and exits", "Security cabin at premises entry", "Fire rated door at fire escape staircase", "Addressable fire detection system", "Fire hydrant system in common areas", "Smoke detectors and sprinkler system on all floors"] },
        { Category: "Occupational Health & Comfort", sort_order: 11, items: ["Building orientation planned for ample natural light and ventilation", "Low VOC paints to prevent indoor pollution", "CFC free air-conditioners", "Use of native plants for landscaping", "Water treatment plant", "Wheelchair friendly common areas", "Motion and heat sensors in ground floor toilets", "High solar reflective exterior paints and roof tiles", "Defined pedestrian walk for joggers and walkers"] },
        { Category: "Solid Waste Management", sort_order: 12, items: ["Sewage treatment plant for recycling wastewater", "Segregation of organic and inorganic waste at source", "Organic waste composter for natural fertilizers"] },
        { Category: "Services", sort_order: 13, items: ["Gas Bank Facility", "100% DG backup for lighting circuits, lifts and common utilities", "Three passenger elevators and one service elevator per core", "Visitor car parking facility", "DG power backup for apartments at additional cost", "GPON infrastructure for multiple internet service providers"] }
      ]
    },
    highlights: {
      metrics: [
        { label: "Acres", value: "17.4" },
        { label: "Towers", value: "5" },
        { label: "Storey", value: "G+40" },
        { label: "Open-to-Sky", value: "70%" },
        { label: "Elevated Landscape", value: "2.5 Acres" },
        { label: "Riverfront Boulevard", value: "1000 Ft." }
      ]
    },
    starting_price: "3.5 Cr",
    locality: "Howrah",
    location: "https://maps.app.goo.gl/V5Mgp2EUt7AZVdfr9",
    zone: "Howrah",
    budget_range: "3.5 Cr onwards",
    project_category: "Residential",
    project_status: "Under Construction",
    hero_image_url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/cover_image/Sansara.jpg",
    rera_id: "WBRERA/P/HOW/2024/001857",
    rera_links: {
      "Phase 1": "https://rera.wb.gov.in/project_details.php?procode=19620000000016",
      "Phase 2": "https://rera.wb.gov.in/project_details.php?procode=16830000000049"
    },
    tag_line: "Riverfront Luxury Residences in Howrah",
    site_plan_content: [
      { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/site_plan/001_SitePlan01.jfif", label: "Sansara Master Plan", sort_order: 1 }
    ],
    unit_plan_content: [
      { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/unit_plan/001_UnitPlan_3BHKUnitA.jfif", label: "3 BHK - Unit A", sort_order: 1 },
      { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/unit_plan/002_UnitPlan_3BHKUnitC.jfif", label: "3 BHK - Unit C", sort_order: 2 },
      { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/unit_plan/003_UnitPlan_4BHKUnitB.jfif", label: "4 BHK - Unit B", sort_order: 3 },
      { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/unit_plan/004_UnitPlan_4BHKUnitD.jfif", label: "4 BHK - Unit D", sort_order: 4 },
      { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/unit_plan/005_UnitPlan_5BHKDuplexUnitC-Lower.jfif", label: "5 BHK Duplex - Unit C (Lower)", sort_order: 5 },
      { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/unit_plan/006_UnitPlan_5BHKDuplexUnitC-Tower2-Lower.jfif", label: "5 BHK Duplex - Unit C (Lower)", sort_order: 6 },
      { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/unit_plan/007_UnitPlan_5BHKDuplexUnitC-Upper.jfif", label: "5 BHK Duplex - Unit C (Upper)", sort_order: 7 }
    ],
    flyer_link: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/brochure/Sansara+E-Flyer.pdf",
    gallery_content: [
      { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/gallery/001_Gallery_Boulevard.jfif", label: "Boulevard", sort_order: 1 },
      { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/gallery/002_Gallery_Elevation.jfif", label: "Elevation", sort_order: 2 },
      { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/gallery/003_Gallery_ElevationAlong_Ghats.jfif", label: "Elevation Along Ghats", sort_order: 3 },
      { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/gallery/004_Gallery_Elevation_Across_Ganges.jfif", label: "Elevation Across Ganges", sort_order: 4 },
      { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/gallery/005_Gallery_Family_lounge.jfif", label: "Family lounge", sort_order: 5 },
      { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/gallery/006_Gallery_Floating_Deck.jfif", label: "Floating Deck", sort_order: 6 },
      { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/gallery/007_Gallery_Infinity_Pool.jfif", label: "Infinity Pool", sort_order: 7 },
      { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/gallery/008_Gallery_OpenLawn_and_Amphitheatre.jfif", label: "Open Lawn and Amphitheatre", sort_order: 8 },
      { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/gallery/009_Gallery_Podium_Side_Walkway.jfif", label: "Podium Side Walkway", sort_order: 9 },
      { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/gallery/010_Gallery_Podium_View.jfif", label: "Podium View", sort_order: 10 },
      { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/gallery/011_Gallery_Senior_Citizen_Recreation_Area.jfif", label: "Senior Citizen Recreation Area", sort_order: 11 },
      { url: "https://tmp-cpapp-assets-dev.s3.ap-south-1.amazonaws.com/projects/1/gallery/012_Gallery_Stepped_garden.jfif", label: "Stepped garden", sort_order: 12 }
    ],
    video_link: "https://youtu.be/vJDc7jU945o",
    testimonial_videos: [
      "https://www.youtube.com/shorts/250Knl0h7kU",
      "https://www.youtube.com/watch?v=esS_mwNlhMw&t=1s"
    ],
    is_visible: true,
    created_date: "2025-12-30 09:14:24.147006",
    last_modified_date: "2026-03-23 17:05:35.421505",
    is_deleted: false
  }
];

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const fetchProjectList = async (params = {}) => {
  await delay(600); // Simulate network
  return MOCK_PROJECTS;
  // return getAPI({ client: api.project, endPoint: "/projects", params });
};

export const fetchProjectById = async (id) => {
  await delay(400);
  return MOCK_PROJECTS.find(p => p.id === id) || null;
  // return getAPI({ client: api.project, endPoint: `/projects/${id}` });
};

export const createProject = async (data) => {
  await delay(800);
  const newProj = { id: Date.now().toString(), ...data, project_name: data.name, location: data.location };
  MOCK_PROJECTS.push(newProj);
  return newProj;
  // return postAPI({ client: api.project, endPoint: "/projects", data });
};

export const updateProject = async (id, data) => {
  await delay(800);
  const idx = MOCK_PROJECTS.findIndex(p => p.id === id);
  if (idx > -1) {
    MOCK_PROJECTS[idx] = { ...MOCK_PROJECTS[idx], ...data, project_name: data.name, location: data.location };
  }
  return MOCK_PROJECTS[idx];
  // return putAPI({ client: api.project, endPoint: `/projects/${id}`, data });
};

export const deleteProject = async (id) => {
  await delay(600);
  MOCK_PROJECTS = MOCK_PROJECTS.filter(p => p.id !== id);
  return { success: true };
  // return deleteAPI({ client: api.project, endPoint: `/projects/${id}` });
};
