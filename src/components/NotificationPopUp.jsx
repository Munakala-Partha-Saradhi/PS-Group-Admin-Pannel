import React from "react";
import { Check } from "lucide-react";

const NotificationPopUp = ({
  type,
  from,
  onClose,
  projectName = "",
  message = "",
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center">
      {/* Background overlay */}
      <div className="absolute inset-0" />

      {/* Popup card */}
      <div
        className="relative w-70 sm:w-87 rounded-2xl p-10 text-center text-white
        bg-white shadow-2xl"
      >
        {/* Icon */}
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gray-200 border border-gray-300">
          <Check className="text-bluetheme" size={22} />
        </div>

        {/* Title */}
        <h2 className="text-lg font-semibold mb-2 text-primary">{type}</h2>

        {/* Description */}
        {from === "blockProperty" ? (
          <p className="text-xs text-gray-500 leading-relaxed mb-6">
            Your request to block the property{" "}
            <span className="font-semibold">Prestige Lakeside Habitat</span>,
            Unit A-101 (3 BHK) has been sent to PS Group. Our executives will
            get in touch with you soon.
          </p>
        ) : (
          from === "scheduleVisit" && (
            <p className="text-xs text-gray-500 leading-relaxed mb-6">
              {message}
              <span className="font-semibold">{" " + projectName}</span>,
            </p>
          )
        )}

        {/* Button */}
        <button
          onClick={onClose}
          className="w-full rounded-lg bg-bluetheme py-2 text-sm font-semibold transition"
        >
          DONE
        </button>
      </div>
    </div>
  );
};

export default NotificationPopUp;
