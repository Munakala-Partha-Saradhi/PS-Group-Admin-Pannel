import React from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useFetchEventsList } from "../../hooks/eventHooks";
import EventCard from "./eventComponents/EventCard";
import EventEmptyState from "./eventComponents/EventEmptyState";
import { SpinerLoader } from "../../components/SpinerLoader";
import { Plus } from "lucide-react";

const TABS = [
  { id: "upcoming", label: "Upcoming" },
  { id: "past", label: "Past Events" },
  { id: "my_bookings", label: "My Bookings" },
];

const EventList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const activeTab = searchParams.get("tab") || "upcoming";

  const handleTabChange = (tabId) => setSearchParams({ tab: tabId });

  const { data: events = [], isLoading } = useFetchEventsList({ type: activeTab });

  return (
    <div className="w-full h-full overflow-y-auto scrollbar-hide px-4 sm:px-6 py-4 sm:py-6 flex flex-col gap-5">

      {/* Header */}
      <div className="px-1 pt-0 pb-0 shrink-0 flex items-start justify-between">
        <div>
          <h1 className="font-playfair font-bold text-xl text-white tracking-wide mb-2">
            Events & Launches
          </h1>
          <p className="font-gotham text-sm text-white uppercase tracking-widest mt-1">
            Explore upcoming and past events
          </p>
        </div>
        {/* Admin: New Event button */}
        <button
          onClick={() => navigate("/events/new")}
          className="flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-white/30 transition shrink-0"
        >
          <Plus className="w-4 h-4" /> New Event
        </button>
      </div>

      {/* TABS */}
      <div className="bg-gray-100 rounded-xl p-1 w-full sm:w-[48%] lg:w-[32%]">
        <div className="flex gap-1">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all
                ${activeTab === tab.id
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
        <EventEmptyState activeTab={activeTab} onBrowsePast={() => handleTabChange("past")} />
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
