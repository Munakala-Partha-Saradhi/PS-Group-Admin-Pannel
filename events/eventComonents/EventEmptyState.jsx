import React from "react";
import { PartyPopper, ChevronRight } from "lucide-react";

const EventEmptyState = ({ activeTab, onBrowsePast }) => {
  return (
    <div className="flex justify-center items-center py-16">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 flex flex-col items-center w-full max-w-md">
        <div className="w-24 h-24 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center mb-5">
          <PartyPopper className="w-10 h-10 text-blue-500" strokeWidth={1.5} />
        </div>
        <h3 className="text-xl font-bold text-gray-900 text-center mb-3">
          More Exciting Events
          <br />
          Are Coming Soon!
        </h3>
        <p className="text-sm text-gray-500 text-center leading-relaxed mb-5">
          Stay tuned as PS Group brings you more exclusive events and
          experiences.
        </p>
        {activeTab !== "past" && (
          <button
            onClick={onBrowsePast}
            className="flex items-center justify-center gap-2 w-full py-3 bg-blue-50 border border-blue-100 rounded-xl hover:bg-blue-100 transition-colors"
          >
            <span className="text-sm font-bold text-blue-500">
              Browse Past Events
            </span>
            <ChevronRight className="w-4 h-4 text-blue-500" />
          </button>
        )}
      </div>
    </div>
  );
};

export default EventEmptyState;