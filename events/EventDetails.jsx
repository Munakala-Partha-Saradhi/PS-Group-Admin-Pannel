// import React, { useState } from "react";
// import { useParams, useLocation, useNavigate } from "react-router-dom";
// import {
//   Calendar,
//   MapPin,
//   Clock,
//   Users,
//   Star,
//   Phone,
//   Mail,
//   ArrowLeft,
//   ChevronLeft,
//   ChevronRight,
//   X,
// } from "lucide-react";
// import { useFetchEventDetails, useFetchEventRegistration } from "../../hooks/eventHooks";

// // ── Lightbox Modal ─────────────────────────────────────────
// const Lightbox = ({ images, startIndex, onClose }) => {
//   const [current, setCurrent] = useState(startIndex);

//   const prev = () => setCurrent((p) => (p === 0 ? images.length - 1 : p - 1));
//   const next = () => setCurrent((p) => (p === images.length - 1 ? 0 : p + 1));

//   return (
//     <div
//       className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
//       onClick={onClose}
//     >
//       <button
//         onClick={onClose}
//         className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
//       >
//         <X className="w-5 h-5 text-white" />
//       </button>

//       <button
//         onClick={(e) => { e.stopPropagation(); prev(); }}
//         className="absolute left-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
//       >
//         <ChevronLeft className="w-5 h-5 text-white" />
//       </button>

//       <img
//         src={images[current]?.image_url}
//         alt=""
//         className="max-h-[85vh] max-w-[85vw] object-contain rounded-xl"
//         onClick={(e) => e.stopPropagation()}
//       />

//       <button
//         onClick={(e) => { e.stopPropagation(); next(); }}
//         className="absolute right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
//       >
//         <ChevronRight className="w-5 h-5 text-white" />
//       </button>

//       <div className="absolute bottom-4 text-white/60 text-sm">
//         {current + 1} / {images.length}
//       </div>
//     </div>
//   );
// };

// // ── Main Component ─────────────────────────────────────────
// const EventDetail = () => {
// //   const { eventId } = useParams();
// //   const location = useLocation();
// //   const navigate = useNavigate();
// //   const isPast = location.state?.isPast ?? false;

// //   const [lightboxIndex, setLightboxIndex] = useState(null);

// //   const { data: event, isLoading } = useFetchEventDetails({ eventId });

// //   // Check if already registered
// //   const { data: registrationData } = useFetchEventRegistration({
// //     eventId,
// //     enabled: !isPast,
// //   });

//  const { eventId } = useParams();
//   const location = useLocation();
//   const navigate = useNavigate();
//   const [lightboxIndex, setLightboxIndex] = useState(null);

//   const { data: event, isLoading } = useFetchEventDetails({ eventId });

//   // isPast — state se aaya + event date se verify
//   const isPastFromState = location.state?.isPast ?? false;
//   const isPastFromDate = event
//     ? new Date(event.event_date) < new Date(new Date().setHours(0, 0, 0, 0))
//     : false;

//   // Dono mein se koi bhi true ho → isPast = true
//   const isPast = isPastFromState || isPastFromDate;

//   // Sirf upcoming events pe registration check karo
//   const { data: registrationData } = useFetchEventRegistration({
//     eventId,
//     enabled: !!event && !isPast,
//   });

//   const isRegistered = registrationData?.already_registered ?? false;

//   const formatDate = (dateStr) => {
//     if (!dateStr) return "TBA";
//     return new Date(dateStr).toLocaleDateString("en-IN", {
//       weekday: "long",
//       day: "2-digit",
//       month: "long",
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

// // TEMPORARILY ADD KARO — debug ke liye
// console.log("isPast:", isPast);
// console.log("registrationData:", registrationData);
// console.log("isRegistered:", isRegistered);

//   if (isLoading) {
//     return (
//       <div className="w-full h-full flex items-center justify-center">
//         <div className="flex flex-col items-center gap-3">
//           <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
//           <p className="text-gray-500 text-sm">Loading event...</p>
//         </div>
//       </div>
//     );
//   }

//   if (!event) {
//     return (
//       <div className="w-full h-full flex items-center justify-center">
//         <p className="text-gray-500">Event not found.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full h-full overflow-y-auto scrollbar-hide bg-gray-50">

//       {/* HERO IMAGE */}
//       <div className="relative w-full h-64 sm:h-80 bg-gray-200">
//         <img
//           src={event.banner_image_url ||
//             "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200"}
//           alt={event.event_name}
//           className="w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

//         {/* Back button */}
//         <button
//           onClick={() => navigate(-1)}
//           className="absolute top-4 left-4 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center hover:bg-black/50 transition"
//         >
//           <ArrowLeft className="w-5 h-5 text-white" />
//         </button>

//         {/* Category badge */}
//         <div className="absolute top-4 right-4 bg-blue-500 px-3 py-1 rounded-full">
//           <span className="text-white text-xs font-bold">
//             {event.category || "Event"}
//           </span>
//         </div>

//         {/* Title overlay */}
//         <div className="absolute bottom-4 left-4 right-4">
//           <h1 className="text-2xl sm:text-3xl font-bold text-white">
//             {event.event_name}
//           </h1>
//           <p className="text-white/80 text-sm mt-1">{event.event_title}</p>
//         </div>
//       </div>

//       <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">

//         {/* QUICK INFO CARDS */}
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
//           <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center gap-3">
//             <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
//               <Calendar className="w-5 h-5 text-blue-500" />
//             </div>
//             <div>
//               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
//                 Date
//               </p>
//               <p className="text-sm font-semibold text-gray-900">
//                 {formatDate(event.event_date)}
//               </p>
//             </div>
//           </div>

//           <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center gap-3">
//             <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center shrink-0">
//               <Clock className="w-5 h-5 text-purple-500" />
//             </div>
//             <div>
//               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
//                 Time
//               </p>
//               <p className="text-sm font-semibold text-gray-900">
//                 {formatTime(event.start_time)}
//               </p>
//             </div>
//           </div>

//           <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center gap-3">
//             <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center shrink-0">
//               <Users className="w-5 h-5 text-green-500" />
//             </div>
//             <div>
//               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
//                 Capacity
//               </p>
//               <p className="text-sm font-semibold text-gray-900">
//                 {event.max_attendees ?? "Open"} seats
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* ABOUT */}
//         {event.about_event && (
//           <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
//             <h2 className="text-base font-bold text-gray-900 mb-3">
//               About Event
//             </h2>
//             <p className="text-sm text-gray-600 leading-relaxed">
//               {event.about_event}
//             </p>
//           </div>
//         )}

//         {/* HIGHLIGHTS */}
//         {event.highlights?.length > 0 && (
//           <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
//             <h2 className="text-base font-bold text-gray-900 mb-3">
//               Highlights
//             </h2>
//             <div className="flex flex-col gap-2">
//               {event.highlights.map((item, i) => (
//                 <div key={i} className="flex items-center gap-3">
//                   <div className="w-6 h-6 rounded-full bg-yellow-50 flex items-center justify-center shrink-0">
//                     <Star className="w-3.5 h-3.5 text-yellow-500" fill="currentColor" />
//                   </div>
//                   <span className="text-sm text-gray-700">{item}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* SCHEDULE */}
//         {event.schedule?.length > 0 && (
//           <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
//             <h2 className="text-base font-bold text-gray-900 mb-4">
//               Schedule
//             </h2>
//             <div className="flex flex-col gap-0">
//               {event.schedule.map((item, i) => (
//                 <div key={i} className="flex gap-4">
//                   {/* Timeline line */}
//                   <div className="flex flex-col items-center">
//                     <div className="w-3 h-3 rounded-full bg-blue-500 shrink-0 mt-1" />
//                     {i < event.schedule.length - 1 && (
//                       <div className="w-0.5 bg-blue-100 flex-1 my-1" />
//                     )}
//                   </div>
//                   <div className="pb-4">
//                     <p className="text-xs font-bold text-blue-500">
//                       {item.schedule_time}
//                     </p>
//                     <p className="text-sm font-semibold text-gray-900 mt-0.5">
//                       {item.title}
//                     </p>
//                     <div className="flex items-center gap-1 mt-1">
//                       <MapPin className="w-3 h-3 text-gray-400" />
//                       <p className="text-xs text-gray-500">{item.location}</p>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* GALLERY */}
//         {event.gallery?.length > 0 && (
//           <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
//             <h2 className="text-base font-bold text-gray-900 mb-3">
//               Gallery
//             </h2>
//             <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
//               {event.gallery.map((img, i) => (
//                 <div
//                   key={img.id}
//                   onClick={() => setLightboxIndex(i)}
//                   className="relative aspect-square rounded-xl overflow-hidden cursor-pointer hover:opacity-90 transition bg-gray-100"
//                 >
//                   <img
//                     src={img.image_url}
//                     alt={img.caption || ""}
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//        {/* VENUE */}
// <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
//   <h2 className="text-base font-bold text-gray-900 mb-3">Venue</h2>
//   <div className="flex items-start gap-3 mb-3">
//     <div className="w-9 h-9 rounded-xl bg-rose-50 flex items-center justify-center shrink-0">
//       <MapPin className="w-4 h-4 text-rose-500" />
//     </div>
//     <div>
//       <p className="text-sm font-semibold text-gray-900">
//         {event.venue_name}
//       </p>
//       <p className="text-xs text-gray-500 mt-0.5">
//         {event.venue_address}
//       </p>
//     </div>
//   </div>
//   <a
//     href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.venue_address)}`}
//     target="_blank"
//     rel="noreferrer"
//     className="block w-full py-2.5 text-center text-sm font-bold text-blue-500 border border-blue-100 bg-blue-50 rounded-xl hover:bg-blue-100 transition">
//     Open in Google Maps
//   </a>
// </div>
//         {/* CONTACT */}
//         {(event.venue_phone || event.venue_email) && (
//           <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
//             <h2 className="text-base font-bold text-gray-900 mb-3">Contact</h2>
//             <div className="flex flex-col gap-3">
//               {event.venue_phone && (
//                 <a
//                   href={`tel:${event.venue_phone}`}
//                   className="flex items-center gap-3 p-3 bg-green-50 border border-green-100 rounded-xl hover:bg-green-100 transition"
//                 >
//                   <Phone className="w-4 h-4 text-green-600" />
//                   <span className="text-sm font-semibold text-green-700">
//                     {event.venue_phone}
//                   </span>
//                 </a>
//               )}
//               {event.venue_email && (
//                 <a
//                   href={`mailto:${event.venue_email}`}
//                   className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-100 rounded-xl hover:bg-blue-100 transition"
//                 >
//                   <Mail className="w-4 h-4 text-blue-600" />
//                   <span className="text-sm font-semibold text-blue-700">
//                     {event.venue_email}
//                   </span>
//                 </a>
//               )}
//             </div>
//           </div>
//         )}
//       </div>

//       {/* BOTTOM ACTION BAR */}
//       {!isPast && (
//         <div className="sticky bottom-0 bg-white border-t border-gray-100 px-4 sm:px-6 py-4 shadow-lg">
//           <div className="max-w-3xl mx-auto">
//             {isRegistered ? (
//               <div className="flex gap-3">
//                 <div className="flex-1 py-3 bg-green-50 border border-green-200 rounded-xl text-center">
//                   <span className="text-sm font-bold text-green-600">
//                     ✓ Registered
//                   </span>
//                 </div>
//                 <button
//                   onClick={() =>
//                     navigate(`/events/${eventId}/modify`)
//                   }
//                   className="flex-1 py-3 bg-blue-500 rounded-xl text-center hover:bg-blue-600 transition"
//                 >
//                   <span className="text-sm font-bold text-white">
//                     Modify Registration
//                   </span>
//                 </button>
//               </div>
//             ) : (
//               <button
//                 onClick={() => navigate(`/events/${eventId}/register`)}
//                 className="w-full py-3.5 bg-blue-500 rounded-xl hover:bg-blue-600 transition"
//               >
//                 <span className="text-sm font-bold text-white">
//                   Register Now
//                 </span>
//               </button>
//             )}
//           </div>
//         </div>
//       )}

//       {/* LIGHTBOX */}
//       {lightboxIndex !== null && (
//         <Lightbox
//           images={event.gallery}
//           startIndex={lightboxIndex}
//           onClose={() => setLightboxIndex(null)}
//         />
//       )}
//     </div>
//   );
// };

// export default EventDetail;

import React, { useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import {
  Calendar,
  MapPin,
  Clock,
  Users,
  Star,
  Phone,
  Mail,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import {
  useFetchEventDetails,
  useFetchEventRegistration,
} from "../../hooks/eventHooks";
import MapLocation from "../properties/projectDetail/projectDetailComponents/MapLocation";
import { useContext } from "react";
import Context from "../../context/Context";
import { SpinerLoader } from "../../components/SpinerLoader";

// ── Lightbox ───────────────────────────────────────────────
const Lightbox = ({ images, startIndex, onClose }) => {
  const [current, setCurrent] = useState(startIndex);
  const prev = () => setCurrent((p) => (p === 0 ? images.length - 1 : p - 1));
  const next = () => setCurrent((p) => (p === images.length - 1 ? 0 : p + 1));

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
      >
        <X className="w-5 h-5 text-white" />
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
        className="absolute left-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
      >
        <ChevronLeft className="w-5 h-5 text-white" />
      </button>
      <img
        src={images[current]?.image_url}
        alt=""
        className="max-h-[85vh] max-w-[85vw] object-contain rounded-xl"
        onClick={(e) => e.stopPropagation()}
      />
      <button
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
        className="absolute right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
      >
        <ChevronRight className="w-5 h-5 text-white" />
      </button>
      <div className="absolute bottom-4 text-white/60 text-sm">
        {current + 1} / {images.length}
      </div>
    </div>
  );
};

// ── Main ───────────────────────────────────────────────────
const EventDetail = () => {
  const { eventId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const { data: event, isLoading } = useFetchEventDetails({ eventId });

  const { user } = useContext(Context);

  const userRole = user?.["custom:role"] || user?.role || user?.member_role;

  // const canRegister =
  //   userRole?.toLowerCase() === "owner" ||
  //   userRole?.toLowerCase() === "manager";

  const role = userRole?.toLowerCase() || "";

  const canRegister = ["owner", "manager"].includes(role);

  console.log("ROLE:", userRole);
  // isPast — state se aaya + event date se verify
  const isPastFromState = location.state?.isPast ?? false;
  const isPastFromDate = event
    ? new Date(event.event_date) < new Date(new Date().setHours(0, 0, 0, 0))
    : false;
  const isPast = isPastFromState || isPastFromDate;

  // Sirf upcoming events pe registration check karo
  const { data: registrationData } = useFetchEventRegistration({
    eventId,
    enabled: !!event && !isPast,
  });

  const isRegistered = registrationData?.already_registered ?? false;

  const formatDate = (dateStr) => {
    if (!dateStr) return "TBA";
    return new Date(dateStr).toLocaleDateString("en-IN", {
      weekday: "long",
      day: "2-digit",
      month: "long",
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

  if (isLoading) {
    return <SpinerLoader />;
  }

  if (!event) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <p className="text-gray-500">Event not found.</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full overflow-y-auto scrollbar-hide">
      {/* HERO IMAGE */}
      <div className="relative w-full h-64 sm:h-80 bg-gray-200">
        <img
          src={
            event.banner_image_url ||
            "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200"
          }
          alt={event.event_name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent" />
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center hover:bg-black/50 transition"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <div className="absolute top-4 right-4 bg-blue-500 px-3 py-1 rounded-full">
          <span className="text-white text-xs font-bold">
            {event.category || "Event"}
          </span>
        </div>
        {/* isPast badge */}
        {isPast && (
          <div className="absolute top-4 left-16 bg-gray-800/80 backdrop-blur-sm px-3 py-1 rounded-full">
            <span className="text-white/80 text-xs font-medium">
              Event Concluded
            </span>
          </div>
        )}
        <div className="absolute bottom-4 left-4 right-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-white drop-shadow-lg">
            {event.event_name}
          </h1>
          <p className="text-white/80 text-sm mt-1">{event.event_title}</p>
          {/* registered badge hero pe bhi */}
          {isRegistered && !isPast && (
            <div className="mt-2 inline-flex items-center gap-1.5 bg-green-500/20 border border-green-400/50 px-3 py-1 rounded-full">
              <span className="text-green-400 text-xs font-bold">
                ✓ You are registered
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-5">
        {/* QUICK INFO */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/90 rounded-2xl p-3 sm:p-4 border border-gray-100 shadow-sm flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
              <Calendar className="w-4 h-4 text-blue-500" />
            </div>
            <div>
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">
                Date
              </p>
              <p className="text-xs font-semibold text-gray-900 leading-tight">
                {formatDate(event.event_date)}
              </p>
            </div>
          </div>

          <div className="bg-white/90 rounded-2xl p-3 sm:p-4 border border-gray-100 shadow-sm flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center shrink-0">
              <Clock className="w-4 h-4 text-purple-500" />
            </div>
            <div>
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">
                Time
              </p>
              <p className="text-xs font-semibold text-gray-900 leading-tight">
                {formatTime(event.start_time)}
              </p>
            </div>
          </div>

          <div className="bg-white/90 rounded-2xl p-3 sm:p-4 border border-gray-100 shadow-sm flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center shrink-0">
              <Users className="w-4 h-4 text-green-500" />
            </div>
            <div>
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide">
                Capacity
              </p>
              <p className="text-xs font-semibold text-gray-900 leading-tight">
                {event.max_attendees ?? "Open"} seats
              </p>
            </div>
          </div>
        </div>
        {/* EVENT DESCRIPTION */}
        {event.event_description && (
          <div className="bg-white/90 rounded-2xl p-4 border border-gray-100 shadow-sm">
            <p className="text-sm text-gray-500 italic leading-relaxed text-center">
              "{event.event_description}"
            </p>
          </div>
        )}

        {/* ABOUT */}
        {event.about_event && (
          <div className="bg-white/90 rounded-2xl p-5 border border-gray-100 shadow-sm">
            <h2 className="text-base font-bold text-gray-900 mb-3">
              About Event
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              {event.about_event}
            </p>
          </div>
        )}

        {/* HIGHLIGHTS */}
        {event.highlights?.length > 0 && (
          <div className="bg-white/90 rounded-2xl p-5 border border-gray-100 shadow-sm">
            <h2 className="text-base font-bold text-gray-900 mb-3">
              Highlights
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {event.highlights.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-yellow-50 rounded-xl px-3 py-2.5"
                >
                  <div className="w-6 h-6 rounded-full bg-yellow-100 flex items-center justify-center shrink-0">
                    <Star
                      className="w-3.5 h-3.5 text-yellow-500"
                      fill="currentColor"
                    />
                  </div>
                  <span className="text-sm text-gray-700 font-medium">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SCHEDULE */}
        {event.schedule?.length > 0 && (
          <div className="bg-white/90 rounded-2xl p-5 border border-gray-100 shadow-sm">
            <h2 className="text-base font-bold text-gray-900 mb-4">Schedule</h2>
            <div className="flex flex-col">
              {event.schedule.map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full bg-blue-500 shrink-0 mt-0.5 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    </div>
                    {i < event.schedule.length - 1 && (
                      <div className="w-0.5 bg-blue-200 flex-1 my-1" />
                    )}
                  </div>
                  <div className="pb-5">
                    <span className="text-[10px] font-bold text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full">
                      {item.schedule_time}
                    </span>
                    <p className="text-sm font-semibold text-gray-900 mt-1.5">
                      {item.title}
                    </p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-gray-400" />
                      <p className="text-xs text-gray-500">{item.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GALLERY */}
        {event.gallery?.length > 0 && (
          <div className="bg-white/90 rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-gray-900">Gallery</h2>
              <span className="text-xs text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">
                {event.gallery.length} photos
              </span>
            </div>
            <div
              onClick={() => setLightboxIndex(0)}
              className="relative w-full h-56 sm:h-72 rounded-xl overflow-hidden cursor-pointer mb-2 group"
            >
              <img
                src={event.gallery[0]?.image_url}
                alt=""
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition" />
            </div>
            {event.gallery.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {event.gallery.slice(1, 5).map((img, i) => {
                  const actualIndex = i + 1;
                  const isLastTile = i === 3 && event.gallery.length > 5;
                  return (
                    <div
                      key={img.id}
                      onClick={() => setLightboxIndex(actualIndex)}
                      className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
                    >
                      <img
                        src={img.image_url}
                        alt={img.caption || ""}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {isLastTile && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center rounded-xl">
                          <span className="text-white text-sm font-bold">
                            +{event.gallery.length - 4} more
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
            {event.gallery.length > 8 && (
              <button
                onClick={() => setLightboxIndex(0)}
                className="w-full mt-3 py-2.5 text-sm font-bold text-blue-500 border border-blue-100 bg-blue-50 rounded-xl hover:bg-blue-100 transition"
              >
                View All {event.gallery.length} Photos
              </button>
            )}
          </div>
        )}

        {/* VENUE */}
        <div className="bg-white/90 rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 pt-5 pb-3">
            <h2 className="text-base font-bold text-gray-900 mb-2">Venue</h2>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-gray-900">
                  {event.venue_name}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">
                  {event.venue_address}
                </p>
              </div>
            </div>
          </div>
          <MapLocation
            location={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.venue_address)}`}
            locality={event.venue_name}
          />
        </div>

        {/* CONTACT */}
        {(event.venue_phone || event.venue_email) && (
          <div className="bg-white/90 rounded-2xl p-5 border border-gray-100 shadow-sm">
            <h2 className="text-base font-bold text-gray-900 mb-3">Contact</h2>
            <div className="flex flex-col gap-3">
              {event.venue_phone && (
                <a
                  href={`tel:${event.venue_phone}`}
                  className="flex items-center gap-3 p-3 bg-green-50 border border-green-100 rounded-xl hover:bg-green-100 transition"
                >
                  <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-sm font-semibold text-green-700">
                    {event.venue_phone}
                  </span>
                </a>
              )}
              {event.venue_email && (
                <a
                  href={`mailto:${event.venue_email}`}
                  className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-100 rounded-xl hover:bg-blue-100 transition"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-sm font-semibold text-blue-700">
                    {event.venue_email}
                  </span>
                </a>
              )}
            </div>
          </div>
        )}

        {/* Bottom padding for sticky bar */}
        {!isPast && canRegister && <div className="h-20" />}
      </div>

      {/* BOTTOM ACTION BAR */}
      {!isPast && canRegister && (
        <div className="sticky bottom-0 bg-black/40 backdrop-blur-md border-t border-white/10 px-4 sm:px-6 py-4">
          <div className="max-w-3xl mx-auto">
            {isRegistered ? (
              <div className="flex gap-3">
                <div className="flex-1 py-3 bg-green-500 border border-green-500 rounded-xl text-center">
                  <span className="text-sm font-bold text-white">
                    ✓ Registered
                  </span>
                </div>
                <button
                  onClick={() => navigate(`/events/${eventId}/modify`)}
                  className="flex-1 py-3 bg-blue-500 rounded-xl text-center hover:bg-blue-600 transition"
                >
                  <span className="text-sm font-bold text-white">
                    Modify Registration
                  </span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => navigate(`/events/${eventId}/register`)}
                className="w-full py-3.5 bg-blue-500 rounded-xl hover:bg-blue-600 transition"
              >
                <span className="text-sm font-bold text-white">
                  Register Now
                </span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* LIGHTBOX */}
      {lightboxIndex !== null && (
        <Lightbox
          images={event.gallery}
          startIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </div>
    //     <div className="w-full h-full overflow-y-auto scrollbar-hide ">
    //       {/* HERO IMAGE */}
    //       <div className="relative w-full h-64 sm:h-80 bg-gray-200">
    //         <img
    //           src={
    //             event.banner_image_url ||
    //             "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200"
    //           }
    //           alt={event.event_name}
    //           className="w-full h-full object-cover"
    //         />
    //         <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
    //         <button
    //           onClick={() => navigate(-1)}
    //           className="absolute top-4 left-4 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center hover:bg-black/50 transition"
    //         >
    //           <ArrowLeft className="w-5 h-5 text-white" />
    //         </button>
    //         <div className="absolute top-4 right-4 bg-blue-500 px-3 py-1 rounded-full">
    //           <span className="text-white text-xs font-bold">
    //             {event.category || "Event"}
    //           </span>
    //         </div>
    //         <div className="absolute bottom-4 left-4 right-4">
    //           <h1 className="text-2xl sm:text-3xl font-bold text-white">
    //             {event.event_name}
    //           </h1>
    //           <p className="text-white/80 text-sm mt-1">{event.event_title}</p>
    //         </div>
    //       </div>

    //       <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
    //         {/* QUICK INFO */}
    //         <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
    //           <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center gap-3">
    //             <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
    //               <Calendar className="w-5 h-5 text-blue-500" />
    //             </div>
    //             <div>
    //               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
    //                 Date
    //               </p>
    //               <p className="text-sm font-semibold text-gray-900">
    //                 {formatDate(event.event_date)}
    //               </p>
    //             </div>
    //           </div>
    //           <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center gap-3">
    //             <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center shrink-0">
    //               <Clock className="w-5 h-5 text-purple-500" />
    //             </div>
    //             <div>
    //               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
    //                 Time
    //               </p>
    //               <p className="text-sm font-semibold text-gray-900">
    //                 {formatTime(event.start_time)}
    //               </p>
    //             </div>
    //           </div>
    //           <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center gap-3">
    //             <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center shrink-0">
    //               <Users className="w-5 h-5 text-green-500" />
    //             </div>
    //             <div>
    //               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
    //                 Capacity
    //               </p>
    //               <p className="text-sm font-semibold text-gray-900">
    //                 {event.max_attendees ?? "Open"} seats
    //               </p>
    //             </div>
    //           </div>
    //         </div>

    //         {/* EVENT DESCRIPTION */}
    //         {event.event_description && (
    //           // <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-5 border border-blue-100">
    //            <div  className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex items-center gap-3">
    //             <p className="text-sm text-gray-600 italic leading-relaxed text-center">
    //               "{event.event_description}"
    //             </p>
    //           </div>
    //         )}

    //         {/* ABOUT */}
    //         {event.about_event && (
    //           <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
    //             <h2 className="text-base font-bold text-gray-900 mb-3">
    //               About Event
    //             </h2>
    //             <p className="text-sm text-gray-600 leading-relaxed">
    //               {event.about_event}
    //             </p>
    //           </div>
    //         )}

    //         {/* HIGHLIGHTS */}
    //         {event.highlights?.length > 0 && (
    //           <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
    //             <h2 className="text-base font-bold text-gray-900 mb-3">
    //               Highlights
    //             </h2>
    //             <div className="flex flex-col gap-2">
    //               {event.highlights.map((item, i) => (
    //                 <div key={i} className="flex items-center gap-3">
    //                   <div className="w-6 h-6 rounded-full bg-yellow-50 flex items-center justify-center shrink-0">
    //                     <Star
    //                       className="w-3.5 h-3.5 text-yellow-500"
    //                       fill="currentColor"
    //                     />
    //                   </div>
    //                   <span className="text-sm text-gray-700">{item}</span>
    //                 </div>
    //               ))}
    //             </div>
    //           </div>
    //         )}

    //         {/* SCHEDULE */}
    //         {event.schedule?.length > 0 && (
    //           <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
    //             <h2 className="text-base font-bold text-gray-900 mb-4">Schedule</h2>
    //             <div className="flex flex-col gap-0">
    //               {event.schedule.map((item, i) => (
    //                 <div key={i} className="flex gap-4">
    //                   <div className="flex flex-col items-center">
    //                     <div className="w-3 h-3 rounded-full bg-blue-500 shrink-0 mt-1" />
    //                     {i < event.schedule.length - 1 && (
    //                       <div className="w-0.5 bg-blue-100 flex-1 my-1" />
    //                     )}
    //                   </div>
    //                   <div className="pb-4">
    //                     <p className="text-xs font-bold text-blue-500">
    //                       {item.schedule_time}
    //                     </p>
    //                     <p className="text-sm font-semibold text-gray-900 mt-0.5">
    //                       {item.title}
    //                     </p>
    //                     <div className="flex items-center gap-1 mt-1">
    //                       <MapPin className="w-3 h-3 text-gray-400" />
    //                       <p className="text-xs text-gray-500">{item.location}</p>
    //                     </div>
    //                   </div>
    //                 </div>
    //               ))}
    //             </div>
    //           </div>
    //         )}

    //         {/* GALLERY */}
    //         {/* {event.gallery?.length > 0 && (
    //           <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
    //             <h2 className="text-base font-bold text-gray-900 mb-3">Gallery</h2>
    //             <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
    //               {event.gallery.map((img, i) => (
    //                 <div
    //                   key={img.id}
    //                   onClick={() => setLightboxIndex(i)}
    //                   className="relative aspect-square rounded-xl overflow-hidden cursor-pointer hover:opacity-90 transition bg-gray-100"
    //                 >
    //                   <img src={img.image_url} alt={img.caption || ""} className="w-full h-full object-cover" />
    //                 </div>
    //               ))}
    //             </div>
    //           </div>
    //         )} */}
    //         {/* GALLERY */}
    //         {event.gallery?.length > 0 && (
    //           <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
    //             <div className="flex items-center justify-between mb-4">
    //               <h2 className="text-base font-bold text-gray-900">Gallery</h2>
    //               <span className="text-xs text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">
    //                 {event.gallery.length} photos
    //               </span>
    //             </div>

    //             {/* First image — big featured */}
    //             <div
    //               onClick={() => setLightboxIndex(0)}
    //               className="relative w-full h-56 sm:h-72 rounded-xl overflow-hidden cursor-pointer mb-2 group"
    //             >
    //               <img
    //                 src={event.gallery[0]?.image_url}
    //                 alt=""
    //                 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
    //               />
    //               <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition" />
    //             </div>

    //             {/* Rest — 4 column grid, max 4 tiles + overlay */}
    //             {event.gallery.length > 1 && (
    //               <div className="grid grid-cols-4 gap-2">
    //                 {event.gallery.slice(1, 5).map((img, i) => {
    //                   const actualIndex = i + 1;
    //                   const isLastTile = i === 3 && event.gallery.length > 5;

    //                   return (
    //                     <div
    //                       key={img.id}
    //                       onClick={() => setLightboxIndex(actualIndex)}
    //                       className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
    //                     >
    //                       <img
    //                         src={img.image_url}
    //                         alt={img.caption || ""}
    //                         className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
    //                       />
    //                       {/* +X more overlay */}
    //                       {isLastTile && (
    //                         <div className="absolute inset-0 bg-black/60 flex items-center justify-center rounded-xl">
    //                           <span className="text-white text-sm font-bold">
    //                             +{event.gallery.length - 4} more
    //                           </span>
    //                         </div>
    //                       )}
    //                     </div>
    //                   );
    //                 })}
    //               </div>
    //             )}

    //             {/* View All button — 8+ photos pe */}
    //             {event.gallery.length > 8 && (
    //               <button
    //                 onClick={() => setLightboxIndex(0)}
    //                 className="w-full mt-3 py-2.5 text-sm font-bold text-blue-500 border border-blue-100 bg-blue-50 rounded-xl hover:bg-blue-100 transition"
    //               >
    //                 View All {event.gallery.length} Photos
    //               </button>
    //             )}
    //           </div>
    //         )}

    //         {/* VENUE — MapLocation component use kar rahe hain */}
    //         <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
    //           <div className="px-5 pt-5">
    //             <h2 className="text-base font-bold text-gray-900 mb-1">Venue</h2>
    //             <div className="flex items-start gap-2 mb-2">
    //               <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
    //               <div>
    //                 <p className="text-sm font-semibold text-gray-900">
    //                   {event.venue_name}
    //                 </p>
    //                 <p className="text-xs text-gray-500 mt-0.5">
    //                   {event.venue_address}
    //                 </p>
    //               </div>
    //             </div>
    //           </div>
    //           {/* Tera existing MapLocation component */}
    //           <MapLocation
    //             location={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.venue_address)}`}
    //             locality={event.venue_name}
    //           />
    //         </div>

    //         {/* CONTACT */}
    //         {(event.venue_phone || event.venue_email) && (
    //           <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
    //             <h2 className="text-base font-bold text-gray-900 mb-3">Contact</h2>
    //             <div className="flex flex-col gap-3">
    //               {event.venue_phone && (
    //                 <a
    //                   href={`tel:${event.venue_phone}`}
    //                   className="flex items-center gap-3 p-3 bg-green-50 border border-green-100 rounded-xl hover:bg-green-100 transition"
    //                 >
    //                   <Phone className="w-4 h-4 text-green-600" />
    //                   <span className="text-sm font-semibold text-green-700">
    //                     {event.venue_phone}
    //                   </span>
    //                 </a>
    //               )}
    //               {event.venue_email && (
    //                 <a
    //                   href={`mailto:${event.venue_email}`}
    //                   className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-100 rounded-xl hover:bg-blue-100 transition"
    //                 >
    //                   <Mail className="w-4 h-4 text-blue-600" />
    //                   <span className="text-sm font-semibold text-blue-700">
    //                     {event.venue_email}
    //                   </span>
    //                 </a>
    //               )}
    //             </div>
    //           </div>
    //         )}
    //       </div>

    //       {/* BOTTOM ACTION BAR */}
    //       {/* {!isPast && canRegister &&(
    //         <div className="sticky bottom-0 bg-white border-t border-gray-100 px-4 sm:px-6 py-4 shadow-lg">
    //           <div className="max-w-3xl mx-auto">
    //             {isRegistered ? (
    //               <div className="flex gap-3">
    //                 <div className="flex-1 py-3 bg-green-50 border border-green-200 rounded-xl text-center">
    //                   <span className="text-sm font-bold text-green-600">
    //                     ✓ Registered
    //                   </span>
    //                 </div>
    //                 <button
    //                   onClick={() => navigate(`/events/${eventId}/modify`)}
    //                   className="flex-1 py-3 bg-blue-500 rounded-xl text-center hover:bg-blue-600 transition"
    //                 >
    //                   <span className="text-sm font-bold text-white">
    //                     Modify Registration
    //                   </span>
    //                 </button>
    //               </div>
    //             ) : (
    //               <button
    //                 onClick={() => navigate(`/events/${eventId}/register`)}
    //                 className="w-full py-3.5 bg-blue-500 rounded-xl hover:bg-blue-600 transition"
    //               >
    //                 <span className="text-sm font-bold text-white">
    //                   Register Now
    //                 </span>
    //               </button>
    //             )}
    //           </div>
    //         </div>
    //       )} */}

    //       {/* BOTTOM ACTION BAR */}
    // {!isPast && canRegister && (
    //   <div className="sticky bottom-0 bg-black/40 backdrop-blur-md border-t border-white/10 px-4 sm:px-6 py-4">
    //     <div className="max-w-3xl mx-auto">
    //       {isRegistered ? (
    //         <div className="flex gap-3">
    //           {/* <div className="flex-1 py-3 bg-white/10 border border-green-400/50 rounded-xl text-center">
    //             <span className="text-sm font-bold text-green-400">
    //               ✓ Registered
    //             </span>
    //           </div> */}
    // <div className="flex-1 py-3 bg-green-500 border border-green-500 rounded-xl text-center">
    //   <span className="text-sm font-bold text-white">✓ Registered</span>
    // </div>
    //           <button
    //             onClick={() => navigate(`/events/${eventId}/modify`)}
    //             className="flex-1 py-3 bg-blue-500 rounded-xl text-center hover:bg-blue-600 transition"
    //           >
    //             <span className="text-sm font-bold text-white">
    //               Modify Registration
    //             </span>
    //           </button>
    //         </div>
    //       ) : (
    //         <button
    //           onClick={() => navigate(`/events/${eventId}/register`)}
    //           className="w-full py-3.5 bg-blue-500 rounded-xl hover:bg-blue-600 transition"
    //         >
    //           <span className="text-sm font-bold text-white">
    //             Register Now
    //           </span>
    //         </button>
    //       )}
    //     </div>
    //   </div>
    // )}

    //       {/* LIGHTBOX */}
    //       {lightboxIndex !== null && (
    //         <Lightbox
    //           images={event.gallery}
    //           startIndex={lightboxIndex}
    //           onClose={() => setLightboxIndex(null)}
    //         />
    //       )}
    //     </div>
  );
};

export default EventDetail;
