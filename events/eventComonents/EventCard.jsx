// import React from "react";
// import { Calendar, MapPin, ChevronRight, Sparkles } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// const EventCard = ({ item, activeTab }) => {
//   const navigate = useNavigate();
//   const isFeatured = item.event_type === "featured" && activeTab === "upcoming";

// //   const handlePress = () => {
// //     navigate(`/events/${item.id}`, {
// //       state: { isPast: activeTab === "past" },
// //     });
// //   };

// const handlePress = () => {
//   // event_date se check karo — past hai ya upcoming
//   const eventDate = new Date(item.event_date);
//   const today = new Date();
//   today.setHours(0, 0, 0, 0);
//   const isEventPast = eventDate < today;

//   navigate(`/events/${item.id}`, {
//     state: { 
//       isPast: activeTab === "past" || isEventPast // ← dono check
//     },
//   });
// };

//   const formatDate = (dateStr) => {
//     if (!dateStr) return "TBA";
//     return new Date(dateStr).toLocaleDateString("en-IN", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   const formatTime = (timeStr) => {
//     if (!timeStr) return "TBA";
//     const [h, m] = timeStr.split(":");
//     const date = new Date();
//     date.setHours(+h, +m);
//     return date.toLocaleTimeString("en-IN", {
//       hour: "2-digit",
//       minute: "2-digit",
//       hour12: true,
//     });
//   };

//   return (
//     <div
//       onClick={handlePress}
//       className={`bg-white rounded-2xl overflow-hidden shadow-sm border cursor-pointer hover:shadow-md transition-shadow
//         ${isFeatured ? "border-blue-500 border-2" : "border-gray-100"}`}
//     >
//       {/* IMAGE */}
//       <div className="relative w-full h-48 bg-gray-100">
//         <img
//           src={
//             item.banner_image_url ||
//             "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800"
//           }
//           alt={item.event_name}
//           className="w-full h-full object-cover"
//         />
//         {/* Gradient overlay */}
//         <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

//         {/* Featured badge */}
//         {isFeatured && (
//           <div className="absolute top-3 left-3 flex items-center gap-1 bg-blue-500 px-2.5 py-1 rounded-lg">
//             <Sparkles className="w-3 h-3 text-white" />
//             <span className="text-white text-[10px] font-bold tracking-wider">
//               FEATURED
//             </span>
//           </div>
//         )}

//         {/* Category tag */}
//         <div className="absolute bottom-3 left-3 bg-white/20 backdrop-blur-sm border border-white/30 px-2.5 py-1 rounded-lg">
//           <span className="text-white text-[10px] font-bold uppercase tracking-wide">
//             {item.category || "Special Event"}
//           </span>
//         </div>
//       </div>

//       {/* CONTENT */}
//       <div className="p-4">
//         {/* Title */}
//         <div className="mb-3">
//           <h3 className="text-base font-bold text-gray-900 truncate">
//             {item.event_name}
//           </h3>
//           <p className="text-sm text-gray-500 truncate mt-0.5">
//             {item.event_title}
//           </p>
//         </div>

//         {/* Info Grid */}
//         <div className="grid grid-cols-2 gap-2 mb-3">
//           {/* Date */}
//           <div className="flex items-start gap-2 bg-gray-50 rounded-xl p-2.5 border border-gray-100">
//             <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
//               <Calendar className="w-3.5 h-3.5 text-blue-500" />
//             </div>
//             <div className="min-w-0">
//               <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">
//                 Date & Time
//               </p>
//               <p className="text-xs font-semibold text-gray-800 truncate">
//                 {formatDate(item.event_date)}
//               </p>
//               <p className="text-[10px] text-gray-500">
//                 {formatTime(item.start_time)}
//               </p>
//             </div>
//           </div>

//           {/* Venue */}
//           <div className="flex items-start gap-2 bg-gray-50 rounded-xl p-2.5 border border-gray-100">
//             <div className="w-7 h-7 rounded-lg bg-rose-50 flex items-center justify-center shrink-0">
//               <MapPin className="w-3.5 h-3.5 text-rose-500" />
//             </div>
//             <div className="min-w-0">
//               <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">
//                 Venue
//               </p>
//               <p className="text-xs font-semibold text-gray-800 truncate">
//                 {item.venue_name || "To Be Announced"}
//               </p>
//               <p className="text-[10px] text-gray-500 truncate">Kolkata</p>
//             </div>
//           </div>
//         </div>

//         {/* Bottom */}
//         <div className="flex items-center justify-between pt-3 border-t border-gray-100">
//           {activeTab !== "past" ? (
//             <div className="flex items-center gap-2">
//               <div className="flex">
//                 {[1, 2, 3].map((i) => (
//                   <div
//                     key={i}
//                     className="w-6 h-6 rounded-full bg-green-400 border-2 border-white"
//                     style={{ marginLeft: i > 1 ? "-8px" : "0" }}
//                   />
//                 ))}
//               </div>
//               <span className="text-xs text-gray-500">
//                 {item.total_registrations || 0} registered
//               </span>
//             </div>
//           ) : (
//             <span className="text-xs text-gray-400 italic">
//               Event Concluded
//             </span>
//           )}

//           <button
//             onClick={handlePress}
//             className="flex items-center gap-1 px-3 py-1.5 bg-gray-900 rounded-xl hover:bg-gray-700 transition-colors"
//           >
//             <span className="text-xs font-bold text-white">
//               {activeTab === "past" ? "Gallery" : "Details"}
//             </span>
//             <ChevronRight className="w-3.5 h-3.5 text-white" />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EventCard;

import React from "react";
import { Calendar, MapPin, ChevronRight, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

const EventCard = ({ item, activeTab }) => {
  const navigate = useNavigate();
  const isFeatured = item.event_type === "featured" && activeTab === "upcoming";

  const handlePress = () => {
    // date se check karo — past hai ya upcoming
    const eventDate = new Date(item.event_date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const isEventPast = eventDate < today;

    navigate(`/events/${item.id}`, {
      state: { isPast: activeTab === "past" || isEventPast },
    });
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "TBA";
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (timeStr) => {
    if (!timeStr) return "TBA";
    const [h, m] = timeStr.split(":");
    const date = new Date();
    date.setHours(+h, +m);
    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div
      onClick={handlePress}
      className={`bg-white rounded-2xl overflow-hidden shadow-sm border cursor-pointer hover:shadow-md transition-shadow
        ${isFeatured ? "border-blue-500 border-2" : "border-gray-100"}`}
    >
      {/* IMAGE */}
      <div className="relative w-full h-48 bg-gray-100">
        <img
          src={
            item.banner_image_url ||
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800"
          }
          alt={item.event_name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Featured badge */}
        {isFeatured && (
          <div className="absolute top-3 left-3 flex items-center gap-1 bg-blue-500 px-2.5 py-1 rounded-lg">
            <Sparkles className="w-3 h-3 text-white" />
            <span className="text-white text-[10px] font-bold tracking-wider">
              FEATURED
            </span>
          </div>
        )}

        {/* is_registered badge */}
        {item.is_registered && (
          <div className="absolute top-3 right-3 bg-green-500 px-2.5 py-1 rounded-full flex items-center gap-1">
            <span className="text-white text-[10px] font-bold">✓ Registered</span>
          </div>
        )}

        {/* Category tag */}
        <div className="absolute bottom-3 left-3 bg-white/20 backdrop-blur-sm border border-white/30 px-2.5 py-1 rounded-lg">
          <span className="text-white text-[10px] font-bold uppercase tracking-wide">
            {item.category || "Special Event"}
          </span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-4">
        <div className="mb-3">
          <h3 className="text-base font-bold text-gray-900 truncate">
            {item.event_name}
          </h3>
          <p className="text-sm text-gray-500 truncate mt-0.5">
            {item.event_title}
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="flex items-start gap-2 bg-gray-50 rounded-xl p-2.5 border border-gray-100">
            <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
              <Calendar className="w-3.5 h-3.5 text-blue-500" />
            </div>
            <div className="min-w-0">
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">
                Date & Time
              </p>
              <p className="text-xs font-semibold text-gray-800 truncate">
                {formatDate(item.event_date)}
              </p>
              <p className="text-[10px] text-gray-500">
                {formatTime(item.start_time)}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2 bg-gray-50 rounded-xl p-2.5 border border-gray-100">
            <div className="w-7 h-7 rounded-lg bg-rose-50 flex items-center justify-center shrink-0">
              <MapPin className="w-3.5 h-3.5 text-rose-500" />
            </div>
            <div className="min-w-0">
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">
                Venue
              </p>
              <p className="text-xs font-semibold text-gray-800 truncate">
                {item.venue_name || "To Be Announced"}
              </p>
              <p className="text-[10px] text-gray-500 truncate">Kolkata</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          {activeTab !== "past" ? (
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-6 h-6 rounded-full bg-green-400 border-2 border-white"
                    style={{ marginLeft: i > 1 ? "-8px" : "0" }}
                  />
                ))}
              </div>
              <span className="text-xs text-gray-500">
                {item.total_registrations || 0} registered
              </span>
            </div>
          ) : (
            <span className="text-xs text-gray-400 italic">
              Event Concluded
            </span>
          )}

          <button
            onClick={(e) => { e.stopPropagation(); handlePress(); }}
            className="flex items-center gap-1 px-3 py-1.5 bg-gray-900 rounded-xl hover:bg-gray-700 transition-colors"
          >
            <span className="text-xs font-bold text-white">
              {activeTab === "past" ? "Gallery" : "Details"}
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;