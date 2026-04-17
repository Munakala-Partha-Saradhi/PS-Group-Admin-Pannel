// import React, { useState, useContext, useMemo, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import {
//   ArrowLeft, Calendar, MapPin, Building2, User,
//   Phone, Mail, Briefcase, Users, CheckSquare,
//   Square, ChevronDown, X, Plus,
// } from "lucide-react";
// import {
//   useFetchEventRegistration,
//   usePatchEventRegistration,
//   useFetchTeamMembers,
// } from "../../hooks/eventHooks";
// import Context from "../../context/Context";

// const SectionLabel = ({ children }) => (
//   <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">
//     {children}
//   </p>
// );

// const ReadOnlyRow = ({ icon: Icon, label, value }) => (
//   <div className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0">
//     <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
//       <Icon className="w-4 h-4 text-blue-500" />
//     </div>
//     <div>
//       <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">{label}</p>
//       <p className="text-sm font-semibold text-gray-800">{value || "N/A"}</p>
//     </div>
//   </div>
// );

// const ModifyRegister = () => {
//   const { eventId } = useParams();
//   const navigate = useNavigate();
//   const { user } = useContext(Context);

//   const [teamMembers, setTeamMembers] = useState([]);
//   const [customers, setCustomers] = useState([]);
//   const [openDropdownIndex, setOpenDropdownIndex] = useState(null);
//   const [isDeclared, setIsDeclared] = useState(false);

//   // APIs
//   const { data: registrationData, isLoading } = useFetchEventRegistration({ eventId });
//   const { data: apiTeamMembers = [] } = useFetchTeamMembers();
//   const { mutate: patchRegistration, isPending } = usePatchEventRegistration({ eventId });

//   const event = registrationData?.event;
//   const channelPartner = registrationData?.channel_partner;
//   const isCustomerCentric = event?.category === "Customer Centric Event";

//   // Pre-fill existing data
//   useEffect(() => {
//     if (registrationData?.already_registered) {
//       const existingTeam = (registrationData.team_members || []).map((m) => ({
//         id: m.channel_partner_member_id || 0,
//         name: m.member_name || "",
//         phone: m.contact_number || "",
//         email: m.email || "",
//       }));
//       setTeamMembers(existingTeam);

//       const existingCustomers = (registrationData.customers || []).map((c) => ({
//         name: c.customer_name || "",
//         phone: c.mobile_number || "",
//         email: c.email || "",
//       }));
//       setCustomers(existingCustomers);
//     }
//   }, [registrationData]);

//   // Team handlers
//   const addTeamMember = () => {
//     if (teamMembers.length >= 5) return;
//     setTeamMembers((p) => [...p, { id: 0, name: "", phone: "", email: "" }]);
//   };

//   const removeTeamMember = (index) =>
//     setTeamMembers((p) => p.filter((_, i) => i !== index));

//   const selectTeamMember = (index, member) => {
//     const memberId = member.member_id || member.id;
//     const isDuplicate = teamMembers.some((m, i) => i !== index && m.id === memberId);
//     if (isDuplicate) { setOpenDropdownIndex(null); return; }
//     setTeamMembers((prev) => {
//       const updated = [...prev];
//       updated[index] = {
//         id: memberId,
//         name: member.name || member.member_name || "",
//         phone: String(member.mobile_no || member.contact_number || member.phone || ""),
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

//   // Customer handlers
//   const addCustomer = () => {
//     if (customers.length >= 5) return;
//     setCustomers((p) => [...p, { name: "", phone: "", email: "" }]);
//   };

//   const removeCustomer = (index) =>
//     setCustomers((p) => p.filter((_, i) => i !== index));

//   const updateCustomerField = (index, field, value) => {
//     setCustomers((prev) => {
//       const updated = [...prev];
//       updated[index][field] = value;
//       return updated;
//     });
//   };

//   const teamCount = teamMembers.length;
//   const customerCount = customers.length;
//   const totalAttendees = useMemo(() => 1 + teamCount + customerCount, [teamCount, customerCount]);

//   const handleSubmit = () => {
//     if (!isDeclared) return;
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
//     patchRegistration(payload, {
//       onSuccess: () => navigate(`/events/${eventId}`),
//     });
//   };

//   const formatDate = (d) =>
//     d ? new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "TBA";

//   if (isLoading) {
//     return (
//       <div className="w-full h-full flex items-center justify-center">
//         <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
//       </div>
//     );
//   }

//   return (
//     <div className="w-full h-full overflow-y-auto scrollbar-hide">
//       {/* HEADER */}
//       <div className="bg-white border-b border-gray-100 px-4 sm:px-6 py-4 flex items-center gap-3 sticky top-0 z-10">
//         <button
//           onClick={() => navigate(-1)}
//           className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition"
//         >
//           <ArrowLeft className="w-4 h-4 text-gray-700" />
//         </button>
//         <h1 className="text-base font-bold text-gray-900">Modify Registration</h1>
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
//                 <p className="text-[10px] font-bold text-gray-400 uppercase">Event Name</p>
//                 <p className="text-sm font-bold text-gray-900">{event?.event_name || "N/A"}</p>
//               </div>
//             </div>
//             <div className="grid grid-cols-2 gap-3">
//               <div className="flex items-center gap-2">
//                 <Calendar className="w-4 h-4 text-blue-400 shrink-0" />
//                 <div>
//                   <p className="text-[10px] text-gray-400 font-bold uppercase">Date</p>
//                   <p className="text-xs font-semibold text-gray-700">{formatDate(event?.event_date)}</p>
//                 </div>
//               </div>
//               <div className="flex items-center gap-2">
//                 <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
//                 <div>
//                   <p className="text-[10px] text-gray-400 font-bold uppercase">Venue</p>
//                   <p className="text-xs font-semibold text-gray-700 truncate">{event?.venue_name || "N/A"}</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* CP DETAILS */}
//         <div>
//           <SectionLabel>CP Details</SectionLabel>
//           <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
//             <ReadOnlyRow icon={Briefcase} label="Registration Type" value={channelPartner?.registration_type} />
//             <ReadOnlyRow icon={Building2} label="Organization Name" value={channelPartner?.organization_name} />
//             <ReadOnlyRow icon={User} label="CP Name" value={channelPartner?.cp_name} />
//             <ReadOnlyRow icon={Phone} label="Mobile Number" value={channelPartner?.mobile_number} />
//             <ReadOnlyRow icon={Mail} label="Email Address" value={channelPartner?.email} />
//           </div>
//         </div>

//         {/* TEAM MEMBERS */}
//         <div>
//           <SectionLabel>CP Team Members ({teamCount}/5)</SectionLabel>
//           <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
//             {teamMembers.map((member, index) => (
//               <div
//                 key={index}
//                 className="bg-gray-50 border border-gray-100 rounded-2xl p-4 mb-3 relative"
//                 style={{ zIndex: openDropdownIndex === index ? 50 : 1 }}
//               >
//                 <div className="flex items-center justify-between mb-3">
//                   <span className="text-[11px] font-bold text-blue-500 uppercase tracking-wider">
//                     Member {index + 1}
//                   </span>
//                   <button
//                     onClick={() => removeTeamMember(index)}
//                     className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center hover:bg-red-200 transition"
//                   >
//                     <X className="w-3.5 h-3.5 text-red-500" />
//                   </button>
//                 </div>

//                 <button
//                   onClick={() => setOpenDropdownIndex(openDropdownIndex === index ? null : index)}
//                   className="w-full flex items-center justify-between px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm mb-3 hover:border-blue-300 transition"
//                 >
//                   <span className={member.name ? "text-gray-800 font-medium" : "text-gray-400"}>
//                     {member.name || "Select from Team"}
//                   </span>
//                   <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${openDropdownIndex === index ? "rotate-180" : ""}`} />
//                 </button>

//                 {openDropdownIndex === index && (
//                   <div className="absolute left-4 right-4 z-50 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden max-h-44 overflow-y-auto">
//                     {apiTeamMembers.length > 0 ? (
//                       apiTeamMembers.map((m) => (
//                         <button
//                           key={m.member_id || m.id}
//                           onClick={() => selectTeamMember(index, m)}
//                           className="w-full text-left px-4 py-3 border-b border-gray-50 hover:bg-blue-50 transition last:border-0"
//                         >
//                           <p className="text-sm font-semibold text-gray-800">{m.name || m.member_name}</p>
//                           <p className="text-xs text-gray-400 mt-0.5">{m.phone || m.mobile_no || "No phone"}</p>
//                         </button>
//                       ))
//                     ) : (
//                       <div className="px-4 py-3 text-sm text-gray-400">No team members found</div>
//                     )}
//                   </div>
//                 )}

//                 <div className="flex gap-2">
//                   <input
//                     type="tel" maxLength={10} placeholder="Mobile"
//                     value={member.phone}
//                     onChange={(e) => updateTeamField(index, "phone", e.target.value.replace(/[^0-9]/g, ""))}
//                     className="flex-1 px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-400"
//                   />
//                   <input
//                     type="email" placeholder="Email"
//                     value={member.email}
//                     onChange={(e) => updateTeamField(index, "email", e.target.value)}
//                     className="flex-[1.5] px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-400"
//                   />
//                 </div>
//               </div>
//             ))}

//             <button
//               onClick={addTeamMember}
//               className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-blue-200 rounded-xl text-sm font-bold text-blue-500 hover:bg-blue-50 transition"
//             >
//               <Plus className="w-4 h-4" /> Add Team Member
//             </button>
//           </div>
//         </div>

//         {/* CUSTOMERS — only Customer Centric Event */}
//         {isCustomerCentric && (
//           <div>
//             <SectionLabel>Customer Registration ({customerCount}/5)</SectionLabel>
//             <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
//               {customers.map((item, index) => (
//                 <div key={index} className="bg-gray-50 border border-green-100 rounded-2xl p-4 mb-3">
//                   <div className="flex items-center justify-between mb-3">
//                     <span className="text-[11px] font-bold text-green-600 uppercase tracking-wider">
//                       Customer {index + 1}
//                     </span>
//                     <button
//                       onClick={() => removeCustomer(index)}
//                       className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center hover:bg-green-200 transition"
//                     >
//                       <X className="w-3.5 h-3.5 text-green-600" />
//                     </button>
//                   </div>
//                   <input
//                     type="text" placeholder="Customer Name" value={item.name}
//                     onChange={(e) => updateCustomerField(index, "name", e.target.value)}
//                     className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-green-400 mb-2"
//                   />
//                   <div className="flex gap-2">
//                     <input
//                       type="tel" maxLength={10} placeholder="Mobile" value={item.phone}
//                       onChange={(e) => updateCustomerField(index, "phone", e.target.value.replace(/[^0-9]/g, ""))}
//                       className="flex-1 px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:border-green-400"
//                     />
//                     <input
//                       type="email" placeholder="Email" value={item.email}
//                       onChange={(e) => updateCustomerField(index, "email", e.target.value)}
//                       className="flex-[1.5] px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:border-green-400"
//                     />
//                   </div>
//                 </div>
//               ))}
//               <button
//                 onClick={addCustomer}
//                 className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-green-200 rounded-xl text-sm font-bold text-green-600 hover:bg-green-50 transition"
//               >
//                 <Plus className="w-4 h-4" /> Add Customer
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
//                 <span className="text-sm font-bold text-gray-900">Total Attendees</span>
//               </div>
//               <span className="text-2xl font-black text-blue-600">{totalAttendees}</span>
//             </div>
//           </div>
//         </div>

//         {/* DECLARATION */}
//         <button
//           onClick={() => setIsDeclared((p) => !p)}
//           className="flex items-center gap-3 w-full text-left"
//         >
//           {isDeclared
//             ? <CheckSquare className="w-5 h-5 text-blue-500 shrink-0" />
//             : <Square className="w-5 h-5 text-gray-400 shrink-0" />
//           }
//           <span className="text-sm text-gray-500">I confirm the details provided are correct.</span>
//         </button>

//         {/* SUBMIT */}
//         <button
//           onClick={handleSubmit}
//           disabled={!isDeclared || isPending}
//           className={`w-full py-4 rounded-2xl text-sm font-bold transition
//             ${isDeclared ? "bg-blue-500 text-white hover:bg-blue-600" : "bg-gray-200 text-gray-400 cursor-not-allowed"}`}
//         >
//           {isPending ? (
//             <span className="flex items-center justify-center gap-2">
//               <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//               Updating...
//             </span>
//           ) : "Update Registration"}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ModifyRegister;

// import React, { useState, useContext, useMemo, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import {
//   ArrowLeft, Calendar, MapPin, Building2, User,
//   Phone, Mail, Briefcase, Users, CheckSquare,
//   Square, ChevronDown, X, Plus,
// } from "lucide-react";
// import {
//   useFetchEventRegistration,
//   usePatchEventRegistration,
//   useFetchTeamMembers,
// } from "../../hooks/eventHooks";
// import Context from "../../context/Context";

// const SectionLabel = ({ children }) => (
//   <p className="text-[11px] font-bold text-white/80 uppercase tracking-widest mb-2">
//     {children}
//   </p>
// );

// const ReadOnlyRow = ({ icon: Icon, label, value }) => (
//   <div className="flex items-center gap-3 py-3 border-b border-white/5 last:border-0">
//     <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
//       <Icon className="w-4 h-4 text-blue-400" />
//     </div>
//     <div>
//       <p className="text-[10px] font-bold text-white/40 uppercase tracking-wide">{label}</p>
//       <p className="text-sm font-semibold text-white">{value || "N/A"}</p>
//     </div>
//   </div>
// );

// const ModifyRegister = () => {
//   const { eventId } = useParams();
//   const navigate = useNavigate();
//   const { user } = useContext(Context);

//   const [teamMembers, setTeamMembers] = useState([]);
//   const [customers, setCustomers] = useState([]);
//   const [openDropdownIndex, setOpenDropdownIndex] = useState(null);
//   const [isDeclared, setIsDeclared] = useState(false);

//   const { data: registrationData, isLoading } = useFetchEventRegistration({ eventId });
//   const { data: apiTeamMembers = [] } = useFetchTeamMembers();
//   const { mutate: patchRegistration, isPending } = usePatchEventRegistration({ eventId });

//   const event = registrationData?.event;
//   const channelPartner = registrationData?.channel_partner;
//   const isCustomerCentric = event?.category === "Customer Centric Event";

//   useEffect(() => {
//     if (registrationData?.already_registered) {
//       setTeamMembers((registrationData.team_members || []).map((m) => ({
//         id: m.channel_partner_member_id || 0,
//         name: m.member_name || "",
//         phone: m.contact_number || "",
//         email: m.email || "",
//       })));
//       setCustomers((registrationData.customers || []).map((c) => ({
//         name: c.customer_name || "",
//         phone: c.mobile_number || "",
//         email: c.email || "",
//       })));
//     }
//   }, [registrationData]);

//   const addTeamMember = () => {
//     if (teamMembers.length >= 5) return;
//     setTeamMembers((p) => [...p, { id: 0, name: "", phone: "", email: "" }]);
//   };
//   const removeTeamMember = (index) =>
//     setTeamMembers((p) => p.filter((_, i) => i !== index));

//   const selectTeamMember = (index, member) => {
//     const memberId = member.member_id || member.id;
//     if (teamMembers.some((m, i) => i !== index && m.id === memberId)) {
//       setOpenDropdownIndex(null);
//       return;
//     }
//     setTeamMembers((prev) => {
//       const updated = [...prev];
//       updated[index] = {
//         id: memberId,
//         name: member.name || member.member_name || "",
//         phone: String(member.mobile_no || member.contact_number || member.phone || ""),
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

//   const addCustomer = () => {
//     if (customers.length >= 5) return;
//     setCustomers((p) => [...p, { name: "", phone: "", email: "" }]);
//   };
//   const removeCustomer = (index) =>
//     setCustomers((p) => p.filter((_, i) => i !== index));

//   const updateCustomerField = (index, field, value) => {
//     setCustomers((prev) => {
//       const updated = [...prev];
//       updated[index][field] = value;
//       return updated;
//     });
//   };

//   const teamCount = teamMembers.length;
//   const customerCount = customers.length;
//   const totalAttendees = useMemo(
//     () => 1 + teamCount + customerCount,
//     [teamCount, customerCount]
//   );

//   const handleSubmit = () => {
//     if (!isDeclared) return;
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
//     patchRegistration(payload, {
//       onSuccess: () => navigate(`/events/${eventId}`),
//     });
//   };

//   const formatDate = (d) =>
//     d ? new Date(d).toLocaleDateString("en-IN", {
//       day: "2-digit", month: "short", year: "numeric",
//     }) : "TBA";

//   if (isLoading) {
//     return (
//       <div className="w-full h-full flex items-center justify-center">
//         <div className="flex flex-col items-center gap-3">
//           <div className="w-10 h-10 border-4 border-blue-400/30 border-t-blue-400 rounded-full animate-spin" />
//           <p className="text-white/50 text-sm">Loading...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full h-full overflow-y-auto scrollbar-hide">

//       {/* HEADER */}
//       <div className="bg-black/30 backdrop-blur-md border-b border-white/10 px-4 sm:px-6 py-4 flex items-center gap-3 sticky top-0 z-10">
//         <button
//           onClick={() => navigate(-1)}
//           className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition"
//         >
//           <ArrowLeft className="w-4 h-4 text-white" />
//         </button>
//         <div>
//           <h1 className="text-base font-bold text-white">Modify Registration</h1>
//           {event?.event_name && (
//             <p className="text-xs text-white/50 mt-0.5">{event.event_name}</p>
//           )}
//         </div>
//       </div>

//       <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-5">

//         {/* EVENT INFO */}
//         <div>
//           <SectionLabel>Event Information</SectionLabel>
//           <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 p-4">
//             <div className="flex items-center gap-3 mb-3 pb-3 border-b border-white/5">
//               <div className="w-9 h-9 rounded-xl bg-blue-500/20 flex items-center justify-center shrink-0">
//                 <Building2 className="w-4 h-4 text-blue-400" />
//               </div>
//               <div>
//                 <p className="text-[10px] font-bold text-white/40 uppercase">Event Name</p>
//                 <p className="text-sm font-bold text-white">{event?.event_name || "N/A"}</p>
//               </div>
//             </div>
//             <div className="grid grid-cols-2 gap-3">
//               <div className="flex items-center gap-2 bg-white/5 rounded-xl p-2.5">
//                 <Calendar className="w-4 h-4 text-blue-400 shrink-0" />
//                 <div>
//                   <p className="text-[10px] text-white/40 font-bold uppercase">Date</p>
//                   <p className="text-xs font-semibold text-white">{formatDate(event?.event_date)}</p>
//                 </div>
//               </div>
//               <div className="flex items-center gap-2 bg-white/5 rounded-xl p-2.5">
//                 <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
//                 <div>
//                   <p className="text-[10px] text-white/40 font-bold uppercase">Venue</p>
//                   <p className="text-xs font-semibold text-white truncate">{event?.venue_name || "N/A"}</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* CP DETAILS */}
//         <div>
//           <SectionLabel>CP Details</SectionLabel>
//           <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 p-4">
//             <ReadOnlyRow icon={Briefcase} label="Registration Type" value={channelPartner?.registration_type} />
//             <ReadOnlyRow icon={Building2} label="Organization Name" value={channelPartner?.organization_name} />
//             <ReadOnlyRow icon={User} label="CP Name" value={channelPartner?.cp_name} />
//             <ReadOnlyRow icon={Phone} label="Mobile Number" value={channelPartner?.mobile_number} />
//             <ReadOnlyRow icon={Mail} label="Email Address" value={channelPartner?.email} />
//           </div>
//         </div>

//         {/* TEAM MEMBERS */}
//         <div>
//           <SectionLabel>CP Team Members ({teamCount}/5)</SectionLabel>
//           <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 p-4">
//             {teamMembers.map((member, index) => (
//               <div
//                 key={index}
//                 className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-3 relative"
//                 style={{ zIndex: openDropdownIndex === index ? 50 : 1 }}
//               >
//                 <div className="flex items-center justify-between mb-3">
//                   <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider">
//                     Member {index + 1}
//                   </span>
//                   <button
//                     onClick={() => removeTeamMember(index)}
//                     className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center hover:bg-red-500/30 transition"
//                   >
//                     <X className="w-3.5 h-3.5 text-red-400" />
//                   </button>
//                 </div>

//                 <button
//                   onClick={() => setOpenDropdownIndex(openDropdownIndex === index ? null : index)}
//                   className="w-full flex items-center justify-between px-3 py-2.5 bg-white/10 border border-white/20 rounded-xl text-sm mb-3 hover:border-blue-400/50 transition"
//                 >
//                   <span className={member.name ? "text-white font-medium" : "text-white/40"}>
//                     {member.name || "Select from Team"}
//                   </span>
//                   <ChevronDown className={`w-4 h-4 text-white/40 transition-transform ${openDropdownIndex === index ? "rotate-180" : ""}`} />
//                 </button>

//                 {openDropdownIndex === index && (
//                   <div className="absolute left-4 right-4 z-50 bg-[#1e293b] border border-white/10 rounded-xl shadow-xl overflow-hidden max-h-44 overflow-y-auto">
//                     {apiTeamMembers.length > 0 ? (
//                       apiTeamMembers.map((m) => (
//                         <button
//                           key={m.member_id || m.id}
//                           onClick={() => selectTeamMember(index, m)}
//                           className="w-full text-left px-4 py-3 border-b border-white/5 hover:bg-white/5 transition last:border-0"
//                         >
//                           <p className="text-sm font-semibold text-white">{m.name || m.member_name}</p>
//                           <p className="text-xs text-white/40 mt-0.5">{m.phone || m.mobile_no || "No phone"}</p>
//                         </button>
//                       ))
//                     ) : (
//                       <div className="px-4 py-3 text-sm text-white/40">No team members found</div>
//                     )}
//                   </div>
//                 )}

//                 <div className="flex gap-2">
//                   <input
//                     type="tel" maxLength={10} placeholder="Mobile"
//                     value={member.phone}
//                     onChange={(e) => updateTeamField(index, "phone", e.target.value.replace(/[^0-9]/g, ""))}
//                     className="flex-1 px-3 py-2.5 bg-white/10 border border-white/20 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-blue-400/50"
//                   />
//                   <input
//                     type="email" placeholder="Email"
//                     value={member.email}
//                     onChange={(e) => updateTeamField(index, "email", e.target.value)}
//                     className="flex-[1.5] px-3 py-2.5 bg-white/10 border border-white/20 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-blue-400/50"
//                   />
//                 </div>
//               </div>
//             ))}

//             <button
//               onClick={addTeamMember}
//               className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-blue-400/40 rounded-xl text-sm font-bold text-blue-400 hover:bg-blue-500/10 transition"
//             >
//               <Plus className="w-4 h-4" /> Add Team Member
//             </button>
//           </div>
//         </div>

//         {/* CUSTOMERS */}
//         {isCustomerCentric && (
//           <div>
//             <SectionLabel>Customer Registration ({customerCount}/5)</SectionLabel>
//             <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 p-4">
//               {customers.map((item, index) => (
//                 <div key={index} className="bg-white/5 border border-green-500/20 rounded-2xl p-4 mb-3">
//                   <div className="flex items-center justify-between mb-3">
//                     <span className="text-[11px] font-bold text-green-400 uppercase tracking-wider">
//                       Customer {index + 1}
//                     </span>
//                     <button
//                       onClick={() => removeCustomer(index)}
//                       className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center hover:bg-green-500/30 transition"
//                     >
//                       <X className="w-3.5 h-3.5 text-green-400" />
//                     </button>
//                   </div>
//                   <input
//                     type="text" placeholder="Customer Name" value={item.name}
//                     onChange={(e) => updateCustomerField(index, "name", e.target.value)}
//                     className="w-full px-3 py-2.5 bg-white/10 border border-white/20 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-green-400/50 mb-2"
//                   />
//                   <div className="flex gap-2">
//                     <input
//                       type="tel" maxLength={10} placeholder="Mobile" value={item.phone}
//                       onChange={(e) => updateCustomerField(index, "phone", e.target.value.replace(/[^0-9]/g, ""))}
//                       className="flex-1 px-3 py-2.5 bg-white/10 border border-white/20 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-green-400/50"
//                     />
//                     <input
//                       type="email" placeholder="Email" value={item.email}
//                       onChange={(e) => updateCustomerField(index, "email", e.target.value)}
//                       className="flex-[1.5] px-3 py-2.5 bg-white/10 border border-white/20 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-green-400/50"
//                     />
//                   </div>
//                 </div>
//               ))}
//               <button
//                 onClick={addCustomer}
//                 className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-green-400/40 rounded-xl text-sm font-bold text-green-400 hover:bg-green-500/10 transition"
//               >
//                 <Plus className="w-4 h-4" /> Add Customer
//               </button>
//             </div>
//           </div>
//         )}

//         {/* SUMMARY */}
//         <div>
//           <SectionLabel>Summary</SectionLabel>
//           <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 p-4">
//             <div className="flex justify-between py-3 border-b border-white/5">
//               <span className="text-sm text-white/60">Total CP Team Members</span>
//               <span className="text-sm font-bold text-white">{teamCount}</span>
//             </div>
//             <div className="flex justify-between py-3 border-b border-white/5">
//               <span className="text-sm text-white/60">Total Customers</span>
//               <span className="text-sm font-bold text-white">{customerCount}</span>
//             </div>
//             <div className="flex justify-between items-center mt-3 p-4 bg-blue-500/20 rounded-xl border border-blue-500/30">
//               <div className="flex items-center gap-2">
//                 <Users className="w-5 h-5 text-blue-400" />
//                 <span className="text-sm font-bold text-white">Total Attendees</span>
//               </div>
//               <span className="text-2xl font-black text-blue-400">{totalAttendees}</span>
//             </div>
//           </div>
//         </div>

//         {/* DECLARATION */}
//         <button
//           onClick={() => setIsDeclared((p) => !p)}
//           className="flex items-center gap-3 w-full text-left p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition"
//         >
//           {isDeclared
//             ? <CheckSquare className="w-5 h-5 text-blue-400 shrink-0" />
//             : <Square className="w-5 h-5 text-white/30 shrink-0" />
//           }
//           <span className="text-sm text-white/60">
//             I confirm the details provided are correct.
//           </span>
//         </button>

//         {/* SUBMIT */}
//         <button
//           onClick={handleSubmit}
//           disabled={!isDeclared || isPending}
//           className={`w-full py-4 rounded-2xl text-sm font-bold transition
//             ${isDeclared
//               ? "bg-blue-500 text-white hover:bg-blue-600 shadow-lg shadow-blue-500/25"
//               : "bg-white/10 text-white/30 cursor-not-allowed"
//             }`}
//         >
//           {isPending ? (
//             <span className="flex items-center justify-center gap-2">
//               <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//               Updating...
//             </span>
//           ) : "Update Registration"}
//         </button>

//         {/* Bottom padding */}
//         <div className="h-6" />
//       </div>
//     </div>
//   );
// };

// export default ModifyRegister;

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
import {
  useFetchEventRegistration,
  usePatchEventRegistration,
} from "../../hooks/eventHooks";
import { useFetchMyTeam } from "../../hooks/myTeamHooks";
import Context from "../../context/Context";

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

const ModifyRegister = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(Context);

  const [teamMembers, setTeamMembers] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [openDropdownIndex, setOpenDropdownIndex] = useState(null);
  const [isDeclared, setIsDeclared] = useState(false);

  const { data: registrationData, isLoading } = useFetchEventRegistration({
    eventId,
  });
  const { data: apiTeamMembers = [] } = useFetchMyTeam({});
  console.log("API Team Members:", apiTeamMembers);
  const { mutate: patchRegistration, isPending } = usePatchEventRegistration({
    eventId,
  });

  const event = registrationData?.event;
  const channelPartner = registrationData?.channel_partner;
  const isCustomerCentric = event?.category === "Customer Centric Event";

  useEffect(() => {
    if (registrationData?.already_registered) {
      setTeamMembers(
        (registrationData.team_members || []).map((m) => ({
          id: m.channel_partner_member_id || 0,
          name: m.member_name || "",
          phone: m.contact_number || "",
          email: m.email || "",
        })),
      );
      setCustomers(
        (registrationData.customers || []).map((c) => ({
          name: c.customer_name || "",
          phone: c.mobile_number || "",
          email: c.email || "",
        })),
      );
    }
  }, [registrationData]);

  const addTeamMember = () => {
    if (teamMembers.length >= 5) return;
    setTeamMembers((p) => [...p, { id: 0, name: "", phone: "", email: "" }]);
  };
  const removeTeamMember = (index) =>
    setTeamMembers((p) => p.filter((_, i) => i !== index));

  const selectTeamMember = (index, member) => {
    const memberId = member.member_id || member.id;
    if (teamMembers.some((m, i) => i !== index && m.id === memberId)) {
      setOpenDropdownIndex(null);
      return;
    }
    setTeamMembers((prev) => {
      const updated = [...prev];
      updated[index] = {
        id: memberId,
        name: member.name || member.member_name || "",
        phone: String(
          member.mobile_no || member.contact_number || member.phone || "",
        ),
        email: member.email_id || member.email || "",
      };
      return updated;
    });
    setOpenDropdownIndex(null);
  };

  const updateTeamField = (index, field, value) => {
    setTeamMembers((prev) => {
      const updated = [...prev];
      updated[index][field] = value;
      return updated;
    });
  };

  const addCustomer = () => {
    if (customers.length >= 5) return;
    setCustomers((p) => [...p, { name: "", phone: "", email: "" }]);
  };
  const removeCustomer = (index) =>
    setCustomers((p) => p.filter((_, i) => i !== index));

  const updateCustomerField = (index, field, value) => {
    setCustomers((prev) => {
      const updated = [...prev];
      updated[index][field] = value;
      return updated;
    });
  };

  const teamCount = teamMembers.length;
  const customerCount = customers.length;
  const totalAttendees = useMemo(
    () => 1 + teamCount + customerCount,
    [teamCount, customerCount],
  );

  const handleSubmit = () => {
    if (!isDeclared) return;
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
    patchRegistration(payload, {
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

  if (isLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blue-400/30 border-t-blue-400 rounded-full animate-spin" />
          <p className="text-white/50 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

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
          <h1 className="text-base font-bold text-white">
            Modify Registration
          </h1>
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
            <ReadOnlyRow
              icon={Briefcase}
              label="Registration Type"
              value={channelPartner?.registration_type}
            />
            <ReadOnlyRow
              icon={Building2}
              label="Organization Name"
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
              <div
                key={index}
                className="bg-gray-50 border border-gray-100 rounded-2xl p-4 mb-3 relative"
                style={{ zIndex: openDropdownIndex === index ? 50 : 1 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold text-blue-500 uppercase tracking-wider">
                    Member {index + 1}
                  </span>
                  <button
                    onClick={() => removeTeamMember(index)}
                    className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center hover:bg-red-200 transition"
                  >
                    <X className="w-3.5 h-3.5 text-red-500" />
                  </button>
                </div>

                <button
                  onClick={() =>
                    setOpenDropdownIndex(
                      openDropdownIndex === index ? null : index,
                    )
                  }
                  className="w-full flex items-center justify-between px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm mb-3 hover:border-blue-300 transition"
                >
                  <span
                    className={
                      member.name
                        ? "text-gray-800 font-medium"
                        : "text-gray-400"
                    }
                  >
                    {member.name || "Select from Team"}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-400 transition-transform ${openDropdownIndex === index ? "rotate-180" : ""}`}
                  />
                </button>

                {openDropdownIndex === index && (
                  <div className="absolute left-4 right-4 z-50 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden max-h-44 overflow-y-auto">
                    {apiTeamMembers?.members?.length > 0 ? (
                      apiTeamMembers?.members?.map((m) => (
                        <button
                          key={m.member_id || m.id}
                          onClick={() => selectTeamMember(index, m)}
                          className="w-full text-left px-4 py-3 border-b border-gray-50 hover:bg-blue-50 transition last:border-0"
                        >
                          <p className="text-sm font-semibold text-gray-800">
                            {m.name || m.member_name}
                          </p>
                          <p className="text-xs text-gray-400 mt-0.5">
                            {m.phone || m.mobile_no || "No phone"}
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
                      updateTeamField(
                        index,
                        "phone",
                        e.target.value.replace(/[^0-9]/g, ""),
                      )
                    }
                    className="flex-1 px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-400"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={member.email}
                    onChange={(e) =>
                      updateTeamField(index, "email", e.target.value)
                    }
                    className="flex-[1.5] px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-400"
                  />
                </div>
              </div>
            ))}
            <button
              onClick={addTeamMember}
              className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-blue-200 rounded-xl text-sm font-bold text-blue-500 hover:bg-blue-50 transition"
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
              {customers.map((item, index) => (
                <div
                  key={index}
                  className="bg-gray-50 border border-green-100 rounded-2xl p-4 mb-3"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold text-green-600 uppercase tracking-wider">
                      Customer {index + 1}
                    </span>
                    <button
                      onClick={() => removeCustomer(index)}
                      className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center hover:bg-green-200 transition"
                    >
                      <X className="w-3.5 h-3.5 text-green-600" />
                    </button>
                  </div>
                  <input
                    type="text"
                    placeholder="Customer Name"
                    value={item.name}
                    onChange={(e) =>
                      updateCustomerField(index, "name", e.target.value)
                    }
                    className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-green-400 mb-2"
                  />
                  <div className="flex gap-2">
                    <input
                      type="tel"
                      maxLength={10}
                      placeholder="Mobile"
                      value={item.phone}
                      onChange={(e) =>
                        updateCustomerField(
                          index,
                          "phone",
                          e.target.value.replace(/[^0-9]/g, ""),
                        )
                      }
                      className="flex-1 px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:border-green-400"
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      value={item.email}
                      onChange={(e) =>
                        updateCustomerField(index, "email", e.target.value)
                      }
                      className="flex-[1.5] px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm placeholder-gray-400 focus:outline-none focus:border-green-400"
                    />
                  </div>
                </div>
              ))}
              <button
                onClick={addCustomer}
                className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-green-200 rounded-xl text-sm font-bold text-green-600 hover:bg-green-50 transition"
              >
                <Plus className="w-4 h-4" /> Add Customer
              </button>
            </div>
          </div>
        )}

        {/* SUMMARY */}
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
              Updating...
            </span>
          ) : (
            "Update Registration"
          )}
        </button>

        {/* Bottom padding */}
        <div className="h-6" />
      </div>
    </div>
  );
};

export default ModifyRegister;

// import React, { useState, useMemo, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import {
//   ArrowLeft, Calendar, MapPin, Building2, User,
//   Phone, Mail, Briefcase, Users, CheckSquare,
//   Square, ChevronDown, X, Plus,
// } from "lucide-react";
// import {
//   useFetchEventRegistration,
//   usePatchEventRegistration,
//   useFetchTeamMembers,
// } from "../../hooks/eventHooks";

// const SectionLabel = ({ children }) => (
//   <p className="text-[11px] font-bold text-white/100 uppercase tracking-widest mb-2">{children}</p>
// );

// const ReadOnlyRow = ({ icon: Icon, label, value }) => (
//   <div className="flex items-center gap-3 py-3 border-b border-white/5 last:border-0">
//     <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
//       <Icon className="w-4 h-4 text-blue-400" />
//     </div>
//     <div>
//       <p className="text-[10px] font-bold text-white/40 uppercase tracking-wide">{label}</p>
//       <p className="text-sm font-semibold text-white">{value || "N/A"}</p>
//     </div>
//   </div>
// );

// const ModifyRegister = () => {
//   const { eventId } = useParams();
//   const navigate = useNavigate();

//   const [teamMembers, setTeamMembers] = useState([]);
//   const [customers, setCustomers] = useState([]);
//   const [openDropdownIndex, setOpenDropdownIndex] = useState(null);
//   const [isDeclared, setIsDeclared] = useState(false);

//   const { data: registrationData, isLoading } = useFetchEventRegistration({ eventId });
//   const { data: apiTeamMembers = [] } = useFetchTeamMembers();
//   const { mutate: patchRegistration, isPending } = usePatchEventRegistration({ eventId });

//   const event = registrationData?.event;
//   const channelPartner = registrationData?.channel_partner;
//   const isCustomerCentric = event?.category === "Customer Centric Event";

//   useEffect(() => {
//     if (registrationData?.already_registered) {
//       setTeamMembers((registrationData.team_members || []).map((m) => ({
//         id: m.channel_partner_member_id || 0,
//         name: m.member_name || "",
//         phone: m.contact_number || "",
//         email: m.email || "",
//       })));
//       setCustomers((registrationData.customers || []).map((c) => ({
//         name: c.customer_name || "",
//         phone: c.mobile_number || "",
//         email: c.email || "",
//       })));
//     }
//   }, [registrationData]);

//   const addTeamMember = () => {
//     if (teamMembers.length >= 5) return;
//     setTeamMembers((p) => [...p, { id: 0, name: "", phone: "", email: "" }]);
//   };
//   const removeTeamMember = (index) => setTeamMembers((p) => p.filter((_, i) => i !== index));
//   const selectTeamMember = (index, member) => {
//     const memberId = member.member_id || member.id;
//     if (teamMembers.some((m, i) => i !== index && m.id === memberId)) { setOpenDropdownIndex(null); return; }
//     setTeamMembers((prev) => {
//       const u = [...prev];
//       u[index] = { id: memberId, name: member.name || member.member_name || "", phone: String(member.mobile_no || member.contact_number || member.phone || ""), email: member.email_id || member.email || "" };
//       return u;
//     });
//     setOpenDropdownIndex(null);
//   };
//   const updateTeamField = (index, field, value) => {
//     setTeamMembers((prev) => { const u = [...prev]; u[index][field] = value; return u; });
//   };
//   const addCustomer = () => {
//     if (customers.length >= 5) return;
//     setCustomers((p) => [...p, { name: "", phone: "", email: "" }]);
//   };
//   const removeCustomer = (index) => setCustomers((p) => p.filter((_, i) => i !== index));
//   const updateCustomerField = (index, field, value) => {
//     setCustomers((prev) => { const u = [...prev]; u[index][field] = value; return u; });
//   };

//   const teamCount = teamMembers.length;
//   const customerCount = customers.length;
//   const totalAttendees = useMemo(() => 1 + teamCount + customerCount, [teamCount, customerCount]);

//   const handleSubmit = () => {
//     if (!isDeclared) return;
//     const payload = {
//       team_members: teamMembers.filter((m) => m.name?.trim()).map((m, idx) => ({ id: m.id, sr_no: idx + 1 })),
//       customers: customers.filter((c) => c.name && c.phone).map((c, idx) => ({ sr_no: idx + 1, customer_name: c.name, mobile_number: c.phone, email: c.email })),
//       declaration_accepted: isDeclared,
//     };
//     patchRegistration(payload, { onSuccess: () => navigate(`/events/${eventId}`) });
//   };

//   const formatDate = (d) => d ? new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "TBA";

//   if (isLoading) {
//     return (
//       <div className="w-full h-full flex items-center justify-center">
//         <div className="w-10 h-10 border-4 border-white/30 border-t-white rounded-full animate-spin" />
//       </div>
//     );
//   }

//   return (
//     <div className="w-full h-full overflow-y-auto scrollbar-hide">

//       {/* HEADER */}
//       <div className="bg-black/20 backdrop-blur-sm border-b border-white/10 px-4 sm:px-6 py-4 flex items-center gap-3 sticky top-0 z-10">
//         <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition">
//           <ArrowLeft className="w-4 h-4 text-white" />
//         </button>
//         <h1 className="text-base font-bold text-white">Modify Registration</h1>
//       </div>

//       <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 flex flex-col gap-5">

//         {/* EVENT INFO */}
//         <div>
//           <SectionLabel>Event Information</SectionLabel>
//           <div className="bg-white/10 rounded-2xl border border-white/10 p-4">
//             <div className="flex items-center gap-3 mb-3 pb-3 border-b border-white/5">
//               <div className="w-9 h-9 rounded-xl bg-blue-500/20 flex items-center justify-center shrink-0">
//                 <Building2 className="w-4 h-4 text-blue-400" />
//               </div>
//               <div>
//                 <p className="text-[10px] font-bold text-white/40 uppercase">Event Name</p>
//                 <p className="text-sm font-bold text-white">{event?.event_name || "N/A"}</p>
//               </div>
//             </div>
//             <div className="grid grid-cols-2 gap-3">
//               <div className="flex items-center gap-2">
//                 <Calendar className="w-4 h-4 text-blue-400 shrink-0" />
//                 <div>
//                   <p className="text-[10px] text-white/40 font-bold uppercase">Date</p>
//                   <p className="text-xs font-semibold text-white">{formatDate(event?.event_date)}</p>
//                 </div>
//               </div>
//               <div className="flex items-center gap-2">
//                 <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
//                 <div>
//                   <p className="text-[10px] text-white/40 font-bold uppercase">Venue</p>
//                   <p className="text-xs font-semibold text-white truncate">{event?.venue_name || "N/A"}</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* CP DETAILS */}
//         <div>
//           <SectionLabel>CP Details</SectionLabel>
//           <div className="bg-white/10 rounded-2xl border border-white/10 p-4">
//             <ReadOnlyRow icon={Briefcase} label="Registration Type" value={channelPartner?.registration_type} />
//             <ReadOnlyRow icon={Building2} label="Organization Name" value={channelPartner?.organization_name} />
//             <ReadOnlyRow icon={User} label="CP Name" value={channelPartner?.cp_name} />
//             <ReadOnlyRow icon={Phone} label="Mobile Number" value={channelPartner?.mobile_number} />
//             <ReadOnlyRow icon={Mail} label="Email Address" value={channelPartner?.email} />
//           </div>
//         </div>

//         {/* TEAM MEMBERS */}
//         <div>
//           <SectionLabel>CP Team Members ({teamCount}/5)</SectionLabel>
//           <div className="bg-white/10 rounded-2xl border border-white/10 p-4">
//             {teamMembers.map((member, index) => (
//               <div key={index} className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-3 relative" style={{ zIndex: openDropdownIndex === index ? 50 : 1 }}>
//                 <div className="flex items-center justify-between mb-3">
//                   <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider">Member {index + 1}</span>
//                   <button onClick={() => removeTeamMember(index)} className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center hover:bg-red-500/30 transition">
//                     <X className="w-3.5 h-3.5 text-red-400" />
//                   </button>
//                 </div>
//                 <button onClick={() => setOpenDropdownIndex(openDropdownIndex === index ? null : index)} className="w-full flex items-center justify-between px-3 py-2.5 bg-white/10 border border-white/20 rounded-xl text-sm mb-3 hover:border-blue-400/50 transition">
//                   <span className={member.name ? "text-white font-medium" : "text-white/40"}>{member.name || "Select from Team"}</span>
//                   <ChevronDown className={`w-4 h-4 text-white/40 transition-transform ${openDropdownIndex === index ? "rotate-180" : ""}`} />
//                 </button>
//                 {openDropdownIndex === index && (
//                   <div className="absolute left-4 right-4 z-50 bg-[#1e293b] border border-white/10 rounded-xl shadow-xl overflow-hidden max-h-44 overflow-y-auto">
//                     {apiTeamMembers.length > 0 ? (
//                       apiTeamMembers.map((m) => (
//                         <button key={m.member_id || m.id} onClick={() => selectTeamMember(index, m)} className="w-full text-left px-4 py-3 border-b border-white/5 hover:bg-white/5 transition last:border-0">
//                           <p className="text-sm font-semibold text-white">{m.name || m.member_name}</p>
//                           <p className="text-xs text-white/40 mt-0.5">{m.phone || m.mobile_no || "No phone"}</p>
//                         </button>
//                       ))
//                     ) : (
//                       <div className="px-4 py-3 text-sm text-white/40">No team members found</div>
//                     )}
//                   </div>
//                 )}
//                 <div className="flex gap-2">
//                   <input type="tel" maxLength={10} placeholder="Mobile" value={member.phone}
//                     onChange={(e) => updateTeamField(index, "phone", e.target.value.replace(/[^0-9]/g, ""))}
//                     className="flex-1 px-3 py-2.5 bg-white/10 border border-white/20 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-blue-400/50"
//                   />
//                   <input type="email" placeholder="Email" value={member.email}
//                     onChange={(e) => updateTeamField(index, "email", e.target.value)}
//                     className="flex-[1.5] px-3 py-2.5 bg-white/10 border border-white/20 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-blue-400/50"
//                   />
//                 </div>
//               </div>
//             ))}
//             <button onClick={addTeamMember} className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-blue-400/40 rounded-xl text-sm font-bold text-blue-400 hover:bg-blue-500/10 transition">
//               <Plus className="w-4 h-4" /> Add Team Member
//             </button>
//           </div>
//         </div>

//         {/* CUSTOMERS */}
//         {isCustomerCentric && (
//           <div>
//             <SectionLabel>Customer Registration ({customerCount}/5)</SectionLabel>
//             <div className="bg-white/10 rounded-2xl border border-white/10 p-4">
//               {customers.map((item, index) => (
//                 <div key={index} className="bg-white/5 border border-green-500/20 rounded-2xl p-4 mb-3">
//                   <div className="flex items-center justify-between mb-3">
//                     <span className="text-[11px] font-bold text-green-400 uppercase tracking-wider">Customer {index + 1}</span>
//                     <button onClick={() => removeCustomer(index)} className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center hover:bg-green-500/30 transition">
//                       <X className="w-3.5 h-3.5 text-green-400" />
//                     </button>
//                   </div>
//                   <input type="text" placeholder="Customer Name" value={item.name}
//                     onChange={(e) => updateCustomerField(index, "name", e.target.value)}
//                     className="w-full px-3 py-2.5 bg-white/10 border border-white/20 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-green-400/50 mb-2"
//                   />
//                   <div className="flex gap-2">
//                     <input type="tel" maxLength={10} placeholder="Mobile" value={item.phone}
//                       onChange={(e) => updateCustomerField(index, "phone", e.target.value.replace(/[^0-9]/g, ""))}
//                       className="flex-1 px-3 py-2.5 bg-white/10 border border-white/20 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-green-400/50"
//                     />
//                     <input type="email" placeholder="Email" value={item.email}
//                       onChange={(e) => updateCustomerField(index, "email", e.target.value)}
//                       className="flex-[1.5] px-3 py-2.5 bg-white/10 border border-white/20 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:border-green-400/50"
//                     />
//                   </div>
//                 </div>
//               ))}
//               <button onClick={addCustomer} className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-green-400/40 rounded-xl text-sm font-bold text-green-400 hover:bg-green-500/10 transition">
//                 <Plus className="w-4 h-4" /> Add Customer
//               </button>
//             </div>
//           </div>
//         )}

//         {/* SUMMARY */}
//         <div>
//           <SectionLabel>Summary</SectionLabel>
//           <div className="bg-white/10 rounded-2xl border border-white/10 p-4">
//             <div className="flex justify-between py-3 border-b border-white/5">
//               <span className="text-sm text-white/60">Total CP Team Members</span>
//               <span className="text-sm font-bold text-white">{teamCount}</span>
//             </div>
//             <div className="flex justify-between py-3 border-b border-white/5">
//               <span className="text-sm text-white/60">Total Customers</span>
//               <span className="text-sm font-bold text-white">{customerCount}</span>
//             </div>
//             <div className="flex justify-between items-center mt-3 p-4 bg-blue-500/20 rounded-xl border border-blue-500/30">
//               <div className="flex items-center gap-2">
//                 <Users className="w-5 h-5 text-blue-400" />
//                 <span className="text-sm font-bold text-white">Total Attendees</span>
//               </div>
//               <span className="text-2xl font-black text-blue-400">{totalAttendees}</span>
//             </div>
//           </div>
//         </div>

//         {/* DECLARATION */}
//         <button onClick={() => setIsDeclared((p) => !p)} className="flex items-center gap-3 w-full text-left">
//           {isDeclared
//             ? <CheckSquare className="w-5 h-5 text-blue-400 shrink-0" />
//             : <Square className="w-5 h-5 text-white/30 shrink-0" />
//           }
//           <span className="text-sm text-white/60">I confirm the details provided are correct.</span>
//         </button>

//         {/* SUBMIT */}
//         <button
//           onClick={handleSubmit}
//           disabled={!isDeclared || isPending}
//           className={`w-full py-4 rounded-2xl text-sm font-bold transition
//             ${isDeclared ? "bg-blue-500 text-white hover:bg-blue-600" : "bg-white/10 text-white/30 cursor-not-allowed"}`}
//         >
//           {isPending ? (
//             <span className="flex items-center justify-center gap-2">
//               <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//               Updating...
//             </span>
//           ) : "Update Registration"}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ModifyRegister;
