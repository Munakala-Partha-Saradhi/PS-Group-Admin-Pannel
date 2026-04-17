import { Dumbbell, X } from "lucide-react";

const AnemitiesDetails = ({ anemities, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-3 sm:px-6">
      {/* MODAL */}
      <div className="w-full max-w-5xl max-h-[90vh] flex flex-col rounded-2xl bg-white shadow-xl overflow-hidden">
        {/* HEADER */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-gray-100 shrink-0">
          {/* Modal Title */}
          <div className="flex items-center gap-2 text-base sm:text-lg font-playfair font-bold text-gray-800">
            ⭐ <span>Highlight Details</span>
          </div>

          {/* Close Icon */}
          <button
            className="text-gray-500 hover:text-gray-800 transition font-gotham"
            onClick={onClose}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* SCROLLABLE CONTENT */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {anemities.map((section, index) => {
              const Icon = Dumbbell;

              return (
                <div
                  key={index}
                  className="border border-gray-200 rounded-xl p-4 space-y-3 transition text-primary"
                >
                  {/* Section Heading */}
                  <div className="flex items-center gap-2 text-sm font-playfair font-semibold text-gray-800">
                    <span className="p-0.5 rounded-full flex items-center justify-center">
                      <span className="w-8 h-8 rounded-full flex items-center justify-center bg-pink-100">
                        <Icon className="w-4 h-4 text-pink-400" />
                      </span>
                    </span>
                    {section.category}
                  </div>

                  {/* Amenities List */}
                  <ul className="space-y-2 text-xs font-mori text-gray-500">
                    {section.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* FOOTER */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-8 px-4 sm:px-6 py-4 border-t border-gray-100 shrink-0">
          <button
            className="text-xs text-gray-700 font-gotham font-medium transition"
            onClick={onClose}
          >
            Close
          </button>

          <button
            className="
              text-xs
              bg-bluetheme
              transition
              font-gotham
              font-semibold
              px-4
              py-2
              rounded-lg
              text-white
              w-full sm:w-auto
            "
          >
            Download Amenities
          </button>
        </div>
      </div>
    </div>
  );
};

export default AnemitiesDetails;
