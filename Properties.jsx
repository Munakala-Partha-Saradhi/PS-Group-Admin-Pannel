// import PropertyCardSection from "./propertyComponents/PropertyCardSection";

// const cards = [
//   {
//     title: "Projects",
//     subtitle: "Manage ongoing projects",
//     image:
//       "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800",
//     navigate: "/projects",
//   },
//   {
//     title: "Blocked Properties",
//     subtitle: "View properties with blocked dates",
//     image:
//       "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?q=80&w=800",
//     navigate: "/blockedProperty",
//   },
//   {
//     title: "Booked Properties",
//     subtitle: "See properties with confirmed bookings",
//     image:
//       "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=800",
//     navigate: "/bookedProperty",
//   },
// ];

// const Properties = () => {
//   return (
//     <div className="h-full px-4 sm:px-6 overflow-y-auto lg:overflow-hidden">
//       {/* DESKTOP CENTER WRAPPER */}
//       <div className="lg:min-h-full lg:flex lg:flex-col lg:justify-center">
//         {/* HEADER */}
//         <div
//           className="

//             py-4 lg:py-2 lg:mb-5
//           "
//         >
//           <h1 className="text-gray-300 text-lg sm:text-xl lg:text-3xl font-semibold text-center">
//             Property Dashboard
//           </h1>
//         </div>

//         {/* CARDS */}
//         <PropertyCardSection cards={cards} />
//       </div>
//     </div>
//   );
// };

// export default Properties;

import PropertyCardSection from "./propertyComponents/PropertyCardSection";

const cards = [
  {
    title: "Projects",
    subtitle: "Manage ongoing projects",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=800",
    navigate: "/projects",
  },
  {
    title: "Blocked Properties",
    subtitle: "View properties with blocked dates",
    image:
      "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?q=80&w=800",
    navigate: "/blockedProperty",
  },
  {
    title: "Booked Properties",
    subtitle: "See properties with confirmed bookings",
    image:
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=800",
    navigate: "/bookedProperty",
  },
];

const Properties = () => {
  return (
    <div className="h-full px-4 sm:px-6 overflow-y-auto lg:overflow-hidden">
      <div className="lg:min-h-full lg:flex lg:flex-col lg:justify-center">
        {/* HEADER */}
        <div className="py-4 lg:py-2 lg:mb-8 text-center">
          <p className="font-gotham text-[11px] uppercase tracking-[0.2em] text-white/40 mb-2">
            PS Group Portal
          </p>
          <h1 className="font-playfair text-gray-100 text-2xl sm:text-3xl lg:text-4xl font-bold">
            Property Dashboard
          </h1>
          <p className="font-mori text-sm text-white/50 mt-2">
            Select a category to get started
          </p>
        </div>

        {/* CARDS */}
        <PropertyCardSection cards={cards} />
      </div>
    </div>
  );
};

export default Properties;
