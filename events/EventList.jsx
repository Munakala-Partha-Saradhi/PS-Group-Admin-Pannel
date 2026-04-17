import React from "react";
import { useSearchParams } from "react-router-dom";
import { useFetchEventsList } from "../../hooks/eventHooks";
import EventCard from "./eventComonents/EventCard";
// import EventEmptyState from "./eventComponents/EventEmptyState";
import EventEmptyState from "./eventComonents/EventEmptyState";
import { SpinerLoader } from "../../components/SpinerLoader";

const TABS = [
  { id: "upcoming", label: "Upcoming" },
  { id: "past", label: "Past Events" },
  { id: "my_bookings", label: "My Bookings" },
];

// const getApiType = (tabId) => {
//   if (tabId === "my_bookings") return "my bookings";
//   return tabId;
// };
const getApiType = (tabId) => {
  return tabId; // "my_bookings" as-is bhejo
};

const EventList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("tab") || "upcoming";

  const handleTabChange = (tabId) => {
    setSearchParams({ tab: tabId });
  };

  //   const { data: events = [], isLoading } = useFetchEventsList({
  //     type: getApiType(activeTab),
  //   });
  const { data: events = [], isLoading } = useFetchEventsList({
    type: activeTab, // "upcoming", "past", "my_bookings" — sab sahi hain
  });

  return (
    <div className="w-full h-full overflow-y-auto scrollbar-hide px-4 sm:px-6 py-4 sm:py-6 flex flex-col gap-5">
      {/* <div>
        <h1 className="text-2xl font-bold text-gray-900">Events & Launches</h1>
        <p className="text-sm text-white-400 mt-1">
          Explore upcoming and past events
        </p>
      </div> */}

      <div className="px-1 pt- pb-0 shrink-0">
        <h1 className="font-playfair font-bold text-xl text-white tracking-wide mb-2">
          Events & Launches
        </h1>
        <p className="font-gotham text-sm  text-white uppercase tracking-widest  mt-1">
          Explore upcoming and past events
        </p>
      </div>

      {/* TABS */}
      {/* <div className="flex bg-gray-100 rounded-xl p-1 w-fit gap-1">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all
              ${activeTab === tab.id
                ? "bg-white text-gray-900 shadow-sm font-bold"
                : "text-gray-500 hover:text-gray-700"
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div> */}
      <div className="bg-gray-100 rounded-xl p-1 w-full sm:w-[48%] lg:w-[32%]">
        <div className="flex gap-1">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all
          ${
            // activeTab === tab.id
            //   ? "bg-white text-gray-900 shadow-sm font-bold"
            //   : "text-gray-500 hover:text-gray-700"
            activeTab === tab.id
              ? "bg-blue-900/90 text-white shadow-sm font-semibold"
              : "text-gray-500 hover:text-gray-700"
          }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* CONTENT */}
      {isLoading ? (
        <SpinerLoader />
      ) : events.length === 0 ? (
        <EventEmptyState
          activeTab={activeTab}
          onBrowsePast={() => handleTabChange("past")}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {events.map((event) => (
            <EventCard key={event.id} item={event} activeTab={activeTab} />
          ))}
        </div>
      )}
    </div>
  );
};

export default EventList;

// import React, { useState } from "react";
// import { useFetchEventsList } from "../../hooks/eventHooks";
// import EventCard from "./eventComonents/EventCard";
// import EventEmptyState from "./eventComonents/EventEmptyState";

// const TABS = [
//   { id: "upcoming", label: "Upcoming" },
//   { id: "past", label: "Past Events" },
//   { id: "my_bookings", label: "My Bookings" },
// ];

// const EventList = () => {
//   const [activeTab, setActiveTab] = useState("upcoming");

//   const { data: events = [], isLoading } = useFetchEventsList({
//     type: activeTab,
//   });

//   return (
//     <div className="w-full h-full overflow-y-auto scrollbar-hide px-4 sm:px-6 py-4 sm:py-6 flex flex-col gap-5">

//       {/* HEADER */}
//       <div>
//         <h1 className="text-2xl font-bold text-gray-900">Events & Launches</h1>
//         <p className="text-sm text-gray-500 mt-1">
//           Explore upcoming and past events
//         </p>
//       </div>

//       {/* TABS */}
//       <div className="flex bg-gray-100 rounded-xl p-1 w-fit gap-1">
//         {TABS.map((tab) => (
//           <button
//             key={tab.id}
//             onClick={() => setActiveTab(tab.id)}
//             className={`px-4 py-2 rounded-lg text-sm font-medium transition-all
//               ${activeTab === tab.id
//                 ? "bg-white text-gray-900 shadow-sm font-bold"
//                 : "text-gray-500 hover:text-gray-700"
//               }`}
//           >
//             {tab.label}
//           </button>
//         ))}
//       </div>

//       {/* CONTENT */}
//       {isLoading ? (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//           {[1, 2, 3].map((i) => (
//             <div
//               key={i}
//               className="bg-gray-100 rounded-2xl h-72 animate-pulse"
//             />
//           ))}
//         </div>
//       ) : events.length === 0 ? (
//         <EventEmptyState
//           activeTab={activeTab}
//           onBrowsePast={() => setActiveTab("past")}
//         />
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//           {events.map((event) => (
//             <EventCard key={event.id} item={event} activeTab={activeTab} />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default EventList;
