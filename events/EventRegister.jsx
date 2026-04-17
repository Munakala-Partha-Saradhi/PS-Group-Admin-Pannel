// import React, { useState, useContext, useMemo,useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import {
//   ArrowLeft,
//   Calendar,
//   MapPin,
//   Building2,
//   User,
//   Phone,
//   Mail,
//   Briefcase,
//   Users,
//   CheckSquare,
//   Square,
//   ChevronDown,
//   X,
//   Plus,
// } from "lucide-react";
// import { toast } from "sonner";
// import {
//   useFetchEventDetails,
//   useFetchEventRegistration,
//   usePostEventRegistration,
// } from "../../hooks/eventHooks";
// // import { useFetchTeamMembers } from "../../hooks/registrationHooks";
// import { useFetchTeamMembers } from "../../hooks/eventHooks";
// import Context from "../../context/Context";
// import { useFetchProfile } from "../../hooks/profileHooks";

// // ── Reusable Section Header ────────────────────────────────
// const SectionLabel = ({ children }) => (
//   <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">
//     {children}
//   </p>
// );

// // ── Read Only Field Row ────────────────────────────────────
// const ReadOnlyRow = ({ icon: Icon, label, value }) => (
//   <div className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0">
//     <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
//       <Icon className="w-4 h-4 text-blue-500" />
//     </div>
//     <div>
//       <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
//         {label}
//       </p>
//       <p className="text-sm font-semibold text-gray-800">{value || "N/A"}</p>
//     </div>
//   </div>
// );

// // ── Team Member Dropdown Row ───────────────────────────────
// const TeamMemberRow = ({
//   index,
//   member,
//   apiTeamMembers,
//   openIndex,
//   setOpenIndex,
//   onSelect,
//   onRemove,
//   onFieldChange,
// }) => {
//   const isOpen = openIndex === index;

//   return (
//     <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 mb-3 relative">
//       {/* Header */}
//       <div className="flex items-center justify-between mb-3">
//         <span className="text-[11px] font-bold text-blue-500 uppercase tracking-wider">
//           Member {index + 1}
//         </span>
//         <button
//           onClick={() => onRemove(index)}
//           className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center hover:bg-red-200 transition"
//         >
//           <X className="w-3.5 h-3.5 text-red-500" />
//         </button>
//       </div>

//       {/* Dropdown trigger */}
//       <button
//         onClick={() => setOpenIndex(isOpen ? null : index)}
//         className="w-full flex items-center justify-between px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm mb-3 hover:border-blue-300 transition"
//       >
//         <span className={member.name ? "text-gray-800 font-medium" : "text-gray-400"}>
//           {member.name || "Select from Team"}
//         </span>
//         <ChevronDown
//           className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
//         />
//       </button>

//       {/* Dropdown menu */}
//       {isOpen && (
//         <div className="absolute left-4 right-4 z-50 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden max-h-44 overflow-y-auto">
//           {apiTeamMembers.length > 0 ? (
//             apiTeamMembers.map((m) => (
//               <button
//                 key={m.member_id || m.id}
//                 onClick={() => onSelect(index, m)}
//                 className="w-full text-left px-4 py-3 border-b border-gray-50 hover:bg-blue-50 transition last:border-0"
//               >
//                 <p className="text-sm font-semibold text-gray-800">
//                   {m.name || m.member_name}
//                 </p>
//                 <p className="text-xs text-gray-400 mt-0.5">
//                   {m.mobile_no || m.contact_number || "No phone"}
//                 </p>
//               </button>
//             ))
//           ) : (
//             <div className="px-4 py-3 text-sm text-gray-400">
//               No team members found
//             </div>
//           )}
//         </div>
//       )}

//       {/* Phone + Email */}
//       <div className="flex gap-2">
//         <input
//           type="tel"
//           maxLength={10}
//           placeholder="Mobile"
//           value={member.phone}
//           onChange={(e) =>
//             onFieldChange(index, "phone", e.target.value.replace(/[^0-9]/g, ""))
//           }
//           className="flex-1 px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-400"
//         />
//         <input
//           type="email"
//           placeholder="Email"
//           value={member.email}
//           onChange={(e) => onFieldChange(index, "email", e.target.value)}
//           className="flex-[1.5] px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-400"
//         />
//       </div>
//     </div>
//   );
// };

// // ── Customer Row ───────────────────────────────────────────
// const CustomerRow = ({ index, customer, onRemove, onFieldChange }) => (
//   <div className="bg-gray-50 border border-green-100 rounded-2xl p-4 mb-3">
//     <div className="flex items-center justify-between mb-3">
//       <span className="text-[11px] font-bold text-green-600 uppercase tracking-wider">
//         Customer {index + 1}
//       </span>
//       <button
//         onClick={() => onRemove(index)}
//         className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center hover:bg-green-200 transition"
//       >
//         <X className="w-3.5 h-3.5 text-green-600" />
//       </button>
//     </div>

//     <input
//       type="text"
//       placeholder="Customer Name"
//       value={customer.name}
//       onChange={(e) => onFieldChange(index, "name", e.target.value)}
//       className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-green-400 mb-2"
//     />

//     <div className="flex gap-2">
//       <input
//         type="tel"
//         maxLength={10}
//         placeholder="Mobile"
//         value={customer.phone}
//         onChange={(e) =>
//           onFieldChange(index, "phone", e.target.value.replace(/[^0-9]/g, ""))
//         }
//         className="flex-1 px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-green-400"
//       />
//       <input
//         type="email"
//         placeholder="Email"
//         value={customer.email}
//         onChange={(e) => onFieldChange(index, "email", e.target.value)}
//         className="flex-[1.5] px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-green-400"
//       />
//     </div>
//   </div>
// );

// // ── Main Component ─────────────────────────────────────────
// // const EventRegister = () => {
// //   const { eventId } = useParams();
// //   const navigate = useNavigate();
// //   const { user } = useContext(Context);

// //   const [teamMembers, setTeamMembers] = useState([]);
// //   const [customers, setCustomers] = useState([]);
// //   const [openDropdownIndex, setOpenDropdownIndex] = useState(null);
// //   const [isDeclared, setIsDeclared] = useState(false);

// //   // APIs
// //   const { data: event } = useFetchEventDetails({ eventId });
// //   const { data: registrationData } = useFetchEventRegistration({ eventId });
// //   const { data: teamData = [] } = useFetchTeamMembers();
// //   const { mutate: submitRegistration, isPending } = usePostEventRegistration({ eventId });

// //   const apiTeamMembers = teamData?.members ?? teamData ?? [];

// //   const isCustomerCentric = event?.category === "Customer Centric Event";

// const EventRegister = () => {
//   const { eventId } = useParams();
//   const navigate = useNavigate();
//   const { user } = useContext(Context); // ye rehne do — login check ke liye

//   const [teamMembers, setTeamMembers] = useState([]);
//   const [customers, setCustomers] = useState([]);
//   const [openDropdownIndex, setOpenDropdownIndex] = useState(null);
//   const [isDeclared, setIsDeclared] = useState(false);

//   // APIs
//   const { data: event } = useFetchEventDetails({ eventId });
//   const { data: registrationData } = useFetchEventRegistration({ eventId });
//   const { data: teamData = [] } = useFetchTeamMembers();
//   const { mutate: submitRegistration, isPending } = usePostEventRegistration({ eventId });

//   // Profile — CP Details ke liye ← SIRF YE ADD KARO
//   const { data: profileInfo } = useFetchProfile();
//   const profile = profileInfo?.userData;

//   const apiTeamMembers = teamData?.members ?? teamData ?? [];
//   const isCustomerCentric = event?.category === "Customer Centric Event";

//   // ── Team Member Handlers ───────────────────────────────
//   const addTeamMember = () => {
//     if (teamMembers.length >= 5) {
//       toast.error("Maximum 5 team members allowed.");
//       return;
//     }
//     setTeamMembers((p) => [...p, { id: 0, name: "", phone: "", email: "" }]);
//   };

//   const removeTeamMember = (index) => {
//     setTeamMembers((p) => p.filter((_, i) => i !== index));
//   };

//   const selectTeamMember = (index, member) => {
//     const memberId = member.member_id || member.id;
//     const isDuplicate = teamMembers.some((m, i) => i !== index && m.id === memberId);
//     if (isDuplicate) {
//       toast.error("This team member is already added.");
//       setOpenDropdownIndex(null);
//       return;
//     }
//     setTeamMembers((prev) => {
//       const updated = [...prev];
//       updated[index] = {
//         id: memberId,
//         name: member.name || member.member_name || "",
//         phone: String(member.mobile_no || member.contact_number || ""),
//         email: member.email_id || member.email || "",
//       };
//       return updated;
//     });
//     setOpenDropdownIndex(null);
//   };

//   const updateTeamField = (index, field, value) => {
//     setTeamMembers((prev) => {
//       const updated = [...prev];
//       updated[index][field] = value;
//       return updated;
//     });
//   };

//   // ── Customer Handlers ──────────────────────────────────
//   const addCustomer = () => {
//     if (customers.length >= 5) {
//       toast.error("Maximum 5 customers allowed.");
//       return;
//     }
//     setCustomers((p) => [...p, { name: "", phone: "", email: "" }]);
//   };

//   const removeCustomer = (index) => {
//     setCustomers((p) => p.filter((_, i) => i !== index));
//   };

//   const updateCustomerField = (index, field, value) => {
//     if ((field === "phone" || field === "email") && value) {
//       const isDup = customers.some(
//         (c, i) => i !== index && c[field]?.toLowerCase() === value.toLowerCase()
//       );
//       if (isDup) {
//         toast.error(`This ${field} is already added.`);
//         return;
//       }
//     }
//     setCustomers((prev) => {
//       const updated = [...prev];
//       updated[index][field] = value;
//       return updated;
//     });
//   };

//   // ── Summary ────────────────────────────────────────────
//   const teamCount = teamMembers.length;
//   const customerCount = customers.length;
//   const totalAttendees = useMemo(
//     () => 1 + teamCount + customerCount,
//     [teamCount, customerCount]
//   );

//   // ── Submit ─────────────────────────────────────────────
//   const handleSubmit = () => {
//     if (!isDeclared) {
//       toast.error("Please confirm the declaration.");
//       return;
//     }

//     const payload = {
//       team_members: teamMembers
//         .filter((m) => m.name?.trim())
//         .map((m, idx) => ({ id: m.id, sr_no: idx + 1 })),
//       customers: customers
//         .filter((c) => c.name && c.phone)
//         .map((c, idx) => ({
//           sr_no: idx + 1,
//           customer_name: c.name,
//           mobile_number: c.phone,
//           email: c.email,
//         })),
//       declaration_accepted: isDeclared,
//     };

//     submitRegistration(payload, {
//       onSuccess: () => navigate(`/events/${eventId}`),
//     });
//   };

//   const formatDate = (d) =>
//     d ? new Date(d).toLocaleDateString("en-IN", {
//         day: "2-digit", month: "short", year: "numeric",
//       })
//     : "TBA";

//   return (
//     <div className="w-full h-full overflow-y-auto scrollbar-hide bg-gray-50">

//       {/* HEADER */}
//       <div className="bg-white border-b border-gray-100 px-4 sm:px-6 py-4 flex items-center gap-3 sticky top-0 z-10">
//         <button
//           onClick={() => navigate(-1)}
//           className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition"
//         >
//           <ArrowLeft className="w-4 h-4 text-gray-700" />
//         </button>
//         <h1 className="text-base font-bold text-gray-900">Event Registration</h1>
//       </div>

//       <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-5">

//         {/* EVENT INFO */}
//         <div>
//           <SectionLabel>Event Information</SectionLabel>
//           <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
//             <div className="flex items-center gap-3 mb-3 pb-3 border-b border-gray-50">
//               <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
//                 <Building2 className="w-4 h-4 text-blue-500" />
//               </div>
//               <div>
//                 <p className="text-[10px] font-bold text-gray-400 uppercase">
//                   Event Name
//                 </p>
//                 <p className="text-sm font-bold text-gray-900">
//                   {event?.event_name || "N/A"}
//                 </p>
//               </div>
//             </div>
//             <div className="grid grid-cols-2 gap-3">
//               <div className="flex items-center gap-2">
//                 <Calendar className="w-4 h-4 text-blue-400 shrink-0" />
//                 <div>
//                   <p className="text-[10px] text-gray-400 font-bold uppercase">Date</p>
//                   <p className="text-xs font-semibold text-gray-700">
//                     {formatDate(event?.event_date)}
//                   </p>
//                 </div>
//               </div>
//               <div className="flex items-center gap-2">
//                 <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
//                 <div>
//                   <p className="text-[10px] text-gray-400 font-bold uppercase">Venue</p>
//                   <p className="text-xs font-semibold text-gray-700 truncate">
//                     {event?.venue_name || "N/A"}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* CP DETAILS */}
//         <div>
//           <SectionLabel>CP Details</SectionLabel>
//           <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
//             <ReadOnlyRow
//               icon={Briefcase}
//               label="Registration Type"
//               value={user?.company_type || "Channel Partner"}
//             />
//             <ReadOnlyRow
//               icon={Building2}
//               label="Organization / Firm Name"
//               value={user?.company_name || user?.firm_name}
//             />
//             <ReadOnlyRow
//               icon={User}
//               label="CP Name"
//               value={user?.member_name || user?.name}
//             />
//             <ReadOnlyRow
//               icon={Phone}
//               label="Mobile Number"
//               value={user?.member_mobile_no || user?.mobile}
//             />
//             <ReadOnlyRow
//               icon={Mail}
//               label="Email Address"
//               value={user?.member_email || user?.email}
//             />
//           </div>
//         </div>

//         {/* TEAM MEMBERS */}
//         <div>
//           <SectionLabel>CP Team Members ({teamCount}/5)</SectionLabel>
//           <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
//             {teamMembers.map((member, index) => (
//               <TeamMemberRow
//                 key={index}
//                 index={index}
//                 member={member}
//                 apiTeamMembers={apiTeamMembers}
//                 openIndex={openDropdownIndex}
//                 setOpenIndex={setOpenDropdownIndex}
//                 onSelect={selectTeamMember}
//                 onRemove={removeTeamMember}
//                 onFieldChange={updateTeamField}
//               />
//             ))}
//             <button
//               onClick={addTeamMember}
//               className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-blue-200 rounded-xl text-sm font-bold text-blue-500 hover:bg-blue-50 transition mt-1"
//             >
//               <Plus className="w-4 h-4" />
//               Add Team Member
//             </button>
//           </div>
//         </div>

//         {/* CUSTOMER REGISTRATION — only for Customer Centric Event */}
//         {isCustomerCentric && (
//           <div>
//             <SectionLabel>Customer Registration ({customerCount}/5)</SectionLabel>
//             <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
//               {customers.map((customer, index) => (
//                 <CustomerRow
//                   key={index}
//                   index={index}
//                   customer={customer}
//                   onRemove={removeCustomer}
//                   onFieldChange={updateCustomerField}
//                 />
//               ))}
//               <button
//                 onClick={addCustomer}
//                 className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-green-200 rounded-xl text-sm font-bold text-green-600 hover:bg-green-50 transition mt-1"
//               >
//                 <Plus className="w-4 h-4" />
//                 Add Customer
//               </button>
//             </div>
//           </div>
//         )}

//         {/* SUMMARY */}
//         <div>
//           <SectionLabel>Summary</SectionLabel>
//           <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
//             <div className="flex justify-between py-3 border-b border-gray-50">
//               <span className="text-sm text-gray-500">Total CP Team Members</span>
//               <span className="text-sm font-bold text-gray-900">{teamCount}</span>
//             </div>
//             <div className="flex justify-between py-3 border-b border-gray-50">
//               <span className="text-sm text-gray-500">Total Customers</span>
//               <span className="text-sm font-bold text-gray-900">{customerCount}</span>
//             </div>
//             <div className="flex justify-between items-center mt-3 p-4 bg-blue-50 rounded-xl border border-blue-100">
//               <div className="flex items-center gap-2">
//                 <Users className="w-5 h-5 text-blue-500" />
//                 <span className="text-sm font-bold text-gray-900">
//                   Total Attendees
//                 </span>
//               </div>
//               <span className="text-2xl font-black text-blue-600">
//                 {totalAttendees}
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* DECLARATION */}
//         <button
//           onClick={() => setIsDeclared((p) => !p)}
//           className="flex items-center gap-3 w-full text-left"
//         >
//           {isDeclared ? (
//             <CheckSquare className="w-5 h-5 text-blue-500 shrink-0" />
//           ) : (
//             <Square className="w-5 h-5 text-gray-400 shrink-0" />
//           )}
//           <span className="text-sm text-gray-500">
//             I confirm the details provided are correct.
//           </span>
//         </button>

//         {/* SUBMIT */}
//         <button
//           onClick={handleSubmit}
//           disabled={!isDeclared || isPending}
//           className={`w-full py-4 rounded-2xl text-sm font-bold transition
//             ${isDeclared
//               ? "bg-blue-500 text-white hover:bg-blue-600"
//               : "bg-gray-200 text-gray-400 cursor-not-allowed"
//             }`}
//         >
//           {isPending ? (
//             <span className="flex items-center justify-center gap-2">
//               <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//               Submitting...
//             </span>
//           ) : (
//             "Register Now"
//           )}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default EventRegister;

import React, { useState, useContext, useMemo, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Building2,
  User,
  Phone,
  Mail,
  Briefcase,
  Users,
  CheckSquare,
  Square,
  ChevronDown,
  X,
  Plus,
} from "lucide-react";
import { toast } from "sonner";
import Context from "../../context/Context";
import {
  useFetchEventDetails,
  useFetchEventRegistration,
  usePostEventRegistration,
} from "../../hooks/eventHooks";
import { useFetchMyTeam } from "../../hooks/myTeamHooks";
// import { useFetchProfile } from "../../hooks/profileHooks";

const SectionLabel = ({ children }) => (
  <p className="text-[11px] font-bold text-white/60 uppercase tracking-widest mb-2">
    {children}
  </p>
);

const ReadOnlyRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0">
    <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
      <Icon className="w-4 h-4 text-blue-500" />
    </div>
    <div>
      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
        {label}
      </p>
      <p className="text-sm font-semibold text-gray-800">{value || "N/A"}</p>
    </div>
  </div>
);

const TeamMemberRow = ({
  index,
  member,
  apiTeamMembers,
  openIndex,
  setOpenIndex,
  onSelect,
  onRemove,
  onFieldChange,
}) => {
  const isOpen = openIndex === index;
  return (
    <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 mb-3 relative">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[11px] font-bold text-blue-500 uppercase tracking-wider">
          Member {index + 1}
        </span>
        <button
          onClick={() => onRemove(index)}
          className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center hover:bg-red-200 transition"
        >
          <X className="w-3.5 h-3.5 text-red-500" />
        </button>
      </div>
      <button
        onClick={() => setOpenIndex(isOpen ? null : index)}
        className="w-full flex items-center justify-between px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm mb-3 hover:border-blue-300 transition"
      >
        <span
          className={
            member.name ? "text-gray-800 font-medium" : "text-gray-400"
          }
        >
          {member.name || "Select from Team"}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      {isOpen && (
        <div className="absolute left-4 right-4 z-50 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden max-h-44 overflow-y-auto">
          {apiTeamMembers.length > 0 ? (
            apiTeamMembers.map((m) => (
              <button
                key={m.member_id || m.id}
                onClick={() => onSelect(index, m)}
                className="w-full text-left px-4 py-3 border-b border-gray-50 hover:bg-blue-50 transition last:border-0"
              >
                <p className="text-sm font-semibold text-gray-800">
                  {m.name || m.member_name}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  {m.mobile_no || m.contact_number || "No phone"}
                </p>
              </button>
            ))
          ) : (
            <div className="px-4 py-3 text-sm text-gray-400">
              No team members found
            </div>
          )}
        </div>
      )}
      <div className="flex gap-2">
        <input
          type="tel"
          maxLength={10}
          placeholder="Mobile"
          value={member.phone}
          onChange={(e) =>
            onFieldChange(index, "phone", e.target.value.replace(/[^0-9]/g, ""))
          }
          className="flex-1 px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-400"
        />
        <input
          type="email"
          placeholder="Email"
          value={member.email}
          onChange={(e) => onFieldChange(index, "email", e.target.value)}
          className="flex-[1.5] px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-400"
        />
      </div>
    </div>
  );
};

const CustomerRow = ({ index, customer, onRemove, onFieldChange }) => (
  <div className="bg-gray-50 border border-green-100 rounded-2xl p-4 mb-3">
    <div className="flex items-center justify-between mb-3">
      <span className="text-[11px] font-bold text-green-600 uppercase tracking-wider">
        Customer {index + 1}
      </span>
      <button
        onClick={() => onRemove(index)}
        className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center hover:bg-green-200 transition"
      >
        <X className="w-3.5 h-3.5 text-green-600" />
      </button>
    </div>
    <input
      type="text"
      placeholder="Customer Name"
      value={customer.name}
      onChange={(e) => onFieldChange(index, "name", e.target.value)}
      className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-green-400 mb-2"
    />
    <div className="flex gap-2">
      <input
        type="tel"
        maxLength={10}
        placeholder="Mobile"
        value={customer.phone}
        onChange={(e) =>
          onFieldChange(index, "phone", e.target.value.replace(/[^0-9]/g, ""))
        }
        className="flex-1 px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-green-400"
      />
      <input
        type="email"
        placeholder="Email"
        value={customer.email}
        onChange={(e) => onFieldChange(index, "email", e.target.value)}
        className="flex-[1.5] px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-green-400"
      />
    </div>
  </div>
);

const EventRegister = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(Context);

  const [teamMembers, setTeamMembers] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [openDropdownIndex, setOpenDropdownIndex] = useState(null);
  const [isDeclared, setIsDeclared] = useState(false);

  const { data: event } = useFetchEventDetails({ eventId });
  const { data: registrationData } = useFetchEventRegistration({ eventId });
  const { data: teamData = [] } = useFetchMyTeam({});
  const { mutate: submitRegistration, isPending } = usePostEventRegistration({
    eventId,
  });
  // const { data: profileInfo } = useFetchProfile();
  // const profile = profileInfo?.userData;

  const channelPartner = registrationData?.channel_partner;

  const apiTeamMembers = teamData?.members ?? teamData ?? [];
  const isCustomerCentric = event?.category === "Customer Centric Event";

  // Role check
  const userRole = user?.["custom:role"] || user?.role || user?.member_role;
  const role = userRole?.toLowerCase() || "";
  const canRegister = ["owner", "manager"].includes(role);

  // Past event check
  const isPast = event
    ? new Date(event.event_date) < new Date(new Date().setHours(0, 0, 0, 0))
    : false;

  // Route protection
  useEffect(() => {
    if (event && (!canRegister || isPast)) {
      navigate(-1);
    }
  }, [canRegister, isPast, event]);

  const addTeamMember = () => {
    if (teamMembers.length >= 5) {
      toast.error("Maximum 5 team members allowed.");
      return;
    }
    setTeamMembers((p) => [...p, { id: 0, name: "", phone: "", email: "" }]);
  };
  const removeTeamMember = (index) =>
    setTeamMembers((p) => p.filter((_, i) => i !== index));
  const selectTeamMember = (index, member) => {
    const memberId = member.member_id || member.id;
    if (teamMembers.some((m, i) => i !== index && m.id === memberId)) {
      toast.error("This team member is already added.");
      setOpenDropdownIndex(null);
      return;
    }
    setTeamMembers((prev) => {
      const updated = [...prev];
      updated[index] = {
        id: memberId,
        name: member.name || member.member_name || "",
        phone: String(member.mobile_no || member.contact_number || ""),
        email: member.email_id || member.email || "",
      };
      return updated;
    });
    setOpenDropdownIndex(null);
  };
  const updateTeamField = (index, field, value) => {
    setTeamMembers((prev) => {
      const u = [...prev];
      u[index][field] = value;
      return u;
    });
  };

  const addCustomer = () => {
    if (customers.length >= 5) {
      toast.error("Maximum 5 customers allowed.");
      return;
    }
    setCustomers((p) => [...p, { name: "", phone: "", email: "" }]);
  };
  const removeCustomer = (index) =>
    setCustomers((p) => p.filter((_, i) => i !== index));
  const updateCustomerField = (index, field, value) => {
    if ((field === "phone" || field === "email") && value) {
      const isDup = customers.some(
        (c, i) =>
          i !== index && c[field]?.toLowerCase() === value.toLowerCase(),
      );
      if (isDup) {
        toast.error(`This ${field} is already added.`);
        return;
      }
    }
    setCustomers((prev) => {
      const u = [...prev];
      u[index][field] = value;
      return u;
    });
  };

  const teamCount = teamMembers.length;
  const customerCount = customers.length;
  const totalAttendees = useMemo(
    () => 1 + teamCount + customerCount,
    [teamCount, customerCount],
  );

  const handleSubmit = () => {
    if (!isDeclared) {
      toast.error("Please confirm the declaration.");
      return;
    }
    if (!canRegister || isPast) {
      toast.error("You are not allowed to register.");
      return;
    }
    const payload = {
      team_members: teamMembers
        .filter((m) => m.name?.trim())
        .map((m, idx) => ({ id: m.id, sr_no: idx + 1 })),
      customers: customers
        .filter((c) => c.name && c.phone)
        .map((c, idx) => ({
          sr_no: idx + 1,
          customer_name: c.name,
          mobile_number: c.phone,
          email: c.email,
        })),
      declaration_accepted: isDeclared,
    };
    submitRegistration(payload, {
      onSuccess: () => navigate(`/events/${eventId}`),
    });
  };

  const formatDate = (d) =>
    d
      ? new Date(d).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "TBA";

  if (!user) return null;

  return (
    <div className="w-full h-full overflow-y-auto scrollbar-hide">
      {/* HEADER */}
      <div className="bg-black/30 backdrop-blur-md border-b border-white/10 px-4 sm:px-6 py-4 flex items-center gap-3 sticky top-0 z-10">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
        >
          <ArrowLeft className="w-4 h-4 text-white" />
        </button>
        <div>
          <h1 className="text-base font-bold text-white">Event Registration</h1>
          {event?.event_name && (
            <p className="text-xs text-white/50 mt-0.5">{event.event_name}</p>
          )}
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-5">
        {/* EVENT INFO */}
        <div>
          <SectionLabel>Event Information</SectionLabel>
          <div className="bg-white/90 rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className="flex items-center gap-3 mb-3 pb-3 border-b border-gray-100">
              <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                <Building2 className="w-4 h-4 text-blue-500" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase">
                  Event Name
                </p>
                <p className="text-sm font-bold text-gray-900">
                  {event?.event_name || "N/A"}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-2.5">
                <Calendar className="w-4 h-4 text-blue-400 shrink-0" />
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">
                    Date
                  </p>
                  <p className="text-xs font-semibold text-gray-700">
                    {formatDate(event?.event_date)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-2.5">
                <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">
                    Venue
                  </p>
                  <p className="text-xs font-semibold text-gray-700 truncate">
                    {event?.venue_name || "N/A"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CP DETAILS */}
        <div>
          <SectionLabel>CP Details</SectionLabel>
          <div className="bg-white/90 rounded-2xl border border-gray-100 shadow-sm p-4">
            {/* <ReadOnlyRow icon={Briefcase} label="Registration Type" value={profile?.company_type || "Channel Partner"} />
            <ReadOnlyRow icon={Building2} label="Organization / Firm Name" value={profile?.company_name || profile?.firm_name} />
            <ReadOnlyRow icon={User} label="CP Name" value={profile?.member_name} />
            <ReadOnlyRow icon={Phone} label="Mobile Number" value={profile?.member_mobile_no} />
            <ReadOnlyRow icon={Mail} label="Email Address" value={profile?.member_email} /> */}
            <ReadOnlyRow
              icon={Briefcase}
              label="Registration Type"
              value={channelPartner?.registration_type}
            />
            <ReadOnlyRow
              icon={Building2}
              label="Organization / Firm Name"
              value={channelPartner?.organization_name}
            />
            <ReadOnlyRow
              icon={User}
              label="CP Name"
              value={channelPartner?.cp_name}
            />
            <ReadOnlyRow
              icon={Phone}
              label="Mobile Number"
              value={channelPartner?.mobile_number}
            />
            <ReadOnlyRow
              icon={Mail}
              label="Email Address"
              value={channelPartner?.email}
            />
          </div>
        </div>

        {/* TEAM MEMBERS */}
        <div>
          <SectionLabel>CP Team Members ({teamCount}/5)</SectionLabel>
          <div className="bg-white/90 rounded-2xl border border-gray-100 shadow-sm p-4">
            {teamMembers.map((member, index) => (
              <TeamMemberRow
                key={index}
                index={index}
                member={member}
                apiTeamMembers={apiTeamMembers}
                openIndex={openDropdownIndex}
                setOpenIndex={setOpenDropdownIndex}
                onSelect={selectTeamMember}
                onRemove={removeTeamMember}
                onFieldChange={updateTeamField}
              />
            ))}
            <button
              onClick={addTeamMember}
              className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-blue-200 rounded-xl text-sm font-bold text-blue-500 hover:bg-blue-50 transition mt-1"
            >
              <Plus className="w-4 h-4" /> Add Team Member
            </button>
          </div>
        </div>

        {/* CUSTOMERS */}
        {isCustomerCentric && (
          <div>
            <SectionLabel>
              Customer Registration ({customerCount}/5)
            </SectionLabel>
            <div className="bg-white/90 rounded-2xl border border-gray-100 shadow-sm p-4">
              {customers.map((customer, index) => (
                <CustomerRow
                  key={index}
                  index={index}
                  customer={customer}
                  onRemove={removeCustomer}
                  onFieldChange={updateCustomerField}
                />
              ))}
              <button
                onClick={addCustomer}
                className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-green-200 rounded-xl text-sm font-bold text-green-600 hover:bg-green-50 transition mt-1"
              >
                <Plus className="w-4 h-4" /> Add Customer
              </button>
            </div>
          </div>
        )}

        {/* SUMMARY */}
        <div>
          <SectionLabel>Summary</SectionLabel>
          <div className="bg-white/90 rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className="flex justify-between py-3 border-b border-gray-100">
              <span className="text-sm text-gray-500">
                Total CP Team Members
              </span>
              <span className="text-sm font-bold text-gray-900">
                {teamCount}
              </span>
            </div>
            <div className="flex justify-between py-3 border-b border-gray-100">
              <span className="text-sm text-gray-500">Total Customers</span>
              <span className="text-sm font-bold text-gray-900">
                {customerCount}
              </span>
            </div>
            <div className="flex justify-between items-center mt-3 p-4 bg-blue-50 rounded-xl border border-blue-100">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-500" />
                <span className="text-sm font-bold text-gray-900">
                  Total Attendees
                </span>
              </div>
              <span className="text-2xl font-black text-blue-600">
                {totalAttendees}
              </span>
            </div>
          </div>
        </div>

        {/* DECLARATION */}
        <button
          onClick={() => setIsDeclared((p) => !p)}
          className="flex items-center gap-3 w-full text-left p-4 bg-white/90 rounded-xl border border-gray-100 shadow-sm hover:bg-white transition"
        >
          {isDeclared ? (
            <CheckSquare className="w-5 h-5 text-blue-500 shrink-0" />
          ) : (
            <Square className="w-5 h-5 text-gray-400 shrink-0" />
          )}
          <span className="text-sm text-gray-500">
            I confirm the details provided are correct.
          </span>
        </button>

        {/* SUBMIT */}
        <button
          onClick={handleSubmit}
          disabled={!isDeclared || isPending}
          className={`w-full py-4 rounded-2xl text-sm font-bold transition
            ${
              isDeclared
                ? "bg-blue-500 text-white hover:bg-blue-600 shadow-lg shadow-blue-500/25"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
        >
          {isPending ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Submitting...
            </span>
          ) : (
            "Register Now"
          )}
        </button>

        <div className="h-6" />
      </div>
    </div>
  );
};

export default EventRegister;
