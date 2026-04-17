// eventService.js — mock data layer for Events (swap with real API when ready)

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

let MOCK_EVENTS = [
  {
    id: 5,
    event_name: "PS Udaan",
    event_title: "A NIGHT TO REMEMBER",
    event_description: "An unforgettable evening of celebration at one of Kolkata's most iconic venues.",
    about_event: "PS Udaan was a spectacular evening celebrating milestones, achievements, and the PS Group family. An unforgettable night of recognition, live performances, and joy at one of Kolkata's most iconic venues — Bengal State Room, ITC Royal Bengal.",
    event_date: "2025-10-24",
    start_time: "19:00:00",
    end_time: null,
    venue_name: "Bengal State Room, ITC Royal Bengal",
    venue_address: "ITC Royal Bengal, 1 JBS Haldane Ave, Kolkata, West Bengal 700105",
    venue_phone: "+91 33 4567 8900",
    venue_email: "events@psgroup.in",
    banner_image_url: "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/2X6A0723+(1).jpg",
    category: "Celebration Event",
    event_type: "general",
    event_status: "approved",
    max_attendees: 500,
    total_registrations: 1,
    is_registered: false,
    highlights: [
      "Awards & Recognition Ceremony",
      "Live Performances",
      "Gourmet Dinner",
      "Celebrating PS Group Family"
    ],
    schedule: [
      { schedule_time: "7:00 PM", title: "Welcome & Arrival", location: "Bengal State Room", display_order: 1 },
      { schedule_time: "7:30 PM", title: "Dinner & Performances", location: "ITC Royal Bengal", display_order: 2 },
      { schedule_time: "9:00 PM", title: "Awards & Recognition", location: "Main Stage", display_order: 3 }
    ],
    gallery: [
      { id: 1, image_url: "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/highlights_2X6A0085.jpg", caption: null, display_order: 1 },
      { id: 2, image_url: "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/highlights_2X6A0099.jpg", caption: null, display_order: 2 },
      { id: 3, image_url: "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/highlights_2X6A0234.jpg", caption: null, display_order: 3 },
      { id: 4, image_url: "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/highlights_2X6A0286.jpg", caption: null, display_order: 4 },
      { id: 5, image_url: "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/highlights_2X6A0333.jpg", caption: null, display_order: 5 },
      { id: 6, image_url: "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/highlights_2X6A0486.jpg", caption: null, display_order: 6 },
      { id: 7, image_url: "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/highlights_2X6A0837.jpg", caption: null, display_order: 7 },
      { id: 8, image_url: "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/highlights_2X6A0917.jpg", caption: null, display_order: 8 },
      { id: 9, image_url: "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/highlights_2X6A1005.jpg", caption: null, display_order: 9 },
      { id: 10, image_url: "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/highlights_2X6A1303.jpg", caption: null, display_order: 10 },
      { id: 11, image_url: "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/highlights_2X6A1317.jpg", caption: null, display_order: 11 },
      { id: 12, image_url: "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/highlights__IDD0642.jpg", caption: null, display_order: 12 },
      { id: 13, image_url: "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/2X6A0821.jpg", caption: null, display_order: 13 },
      { id: 14, image_url: "https://cpapp-dev-event-photos.s3.ap-south-1.amazonaws.com/2X6A1289.jpg", caption: null, display_order: 14 }
    ]
  }
];

export const fetchEventsList = async (params = {}) => {
  await delay(500);
  const type = params?.type || "past";
  // All mock events are past — return them only on "past" tab
  if (type === "upcoming" || type === "my_bookings") {
    return { status: "success", type, count: 0, events: [] };
  }
  return { status: "success", type, count: MOCK_EVENTS.length, events: MOCK_EVENTS };
};

export const fetchEventById = async (id) => {
  await delay(400);
  const ev = MOCK_EVENTS.find((e) => String(e.id) === String(id));
  if (!ev) return null;
  return { status: "success", event: ev };
};

export const createEvent = async (data) => {
  await delay(700);
  const newEvent = { id: Date.now(), ...data };
  MOCK_EVENTS.push(newEvent);
  return { status: "success", event: newEvent };
};

export const updateEvent = async (id, data) => {
  await delay(600);
  MOCK_EVENTS = MOCK_EVENTS.map((e) => String(e.id) === String(id) ? { ...e, ...data } : e);
  return { status: "success", event: MOCK_EVENTS.find((e) => String(e.id) === String(id)) };
};

export const deleteEvent = async (id) => {
  await delay(500);
  MOCK_EVENTS = MOCK_EVENTS.filter((e) => String(e.id) !== String(id));
  return { status: "success" };
};