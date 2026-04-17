import { ArrowUpRight, Share2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useProjectAssets } from "../../../../hooks/projectHooks";
import { CircularSpiner } from "../../../../components/SpinerLoader";
import CollateralModal from "./Collateralmodel";

const STATUS_STYLES = {
  "ready to move": "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
  "ready to live": "bg-teal-50 text-teal-700 ring-1 ring-teal-200",
  "under construction": "bg-sky-50 text-sky-700 ring-1 ring-sky-200",
};

export default function MarketingCard({
  item,
  isSelected,
  isSelectionMode,
  onLongPress,
  onSelect,
  onAssetsLoaded,
  onModalOpen, // ✅ modal open hone pe parent ko batao
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [sharing, setSharing] = useState(false);
  const longPressTimer = useRef(null);

  const {
    data: projectAssets,
    isLoading,
    isFetching,
  } = useProjectAssets({ projectId: item?.id });

  const statusKey = item?.project_status?.toLowerCase() ?? "";
  const statusClass =
    STATUS_STYLES[statusKey] ?? "bg-gray-50 text-gray-600 ring-1 ring-gray-200";

  const totalAssets = projectAssets?.count?.total || 0;

  useEffect(() => {
    if (projectAssets && onAssetsLoaded) {
      const urls = [
        ...(projectAssets?.creatives || []),
        ...(projectAssets?.videos || []),
        ...(projectAssets?.emailer || []),
        ...(projectAssets?.captions || []),
        ...(projectAssets?.["e-flyer"] || []),
      ].filter((u) => typeof u === "string" && u.startsWith("http"));
      onAssetsLoaded(item.id, urls);
    }
  }, [projectAssets]);

  const handleMouseDown = () => {
    longPressTimer.current = setTimeout(() => onLongPress(item.id), 600);
  };
  const handleMouseUp = () => clearTimeout(longPressTimer.current);
  const handleTouchStart = () => {
    longPressTimer.current = setTimeout(() => onLongPress(item.id), 600);
  };
  const handleTouchEnd = () => clearTimeout(longPressTimer.current);

  // ✅ Card click = select/deselect
  const handleCardClick = () => {
    onSelect(item.id);
  };

  // ✅ Modal open — selection clear + modal open
  const handleOpenModal = (e) => {
    e.stopPropagation();
    onModalOpen?.();      // selection clear karo
    setModalOpen(true);   // modal open karo
  };

  const handleQuickShare = async (e) => {
    e.stopPropagation();
    if (sharing) return;

    const allUrls = [
      ...(projectAssets?.creatives || []),
      ...(projectAssets?.videos || []),
      ...(projectAssets?.emailer || []),
      ...(projectAssets?.captions || []),
      ...(projectAssets?.["e-flyer"] || []),
    ].filter((u) => typeof u === "string" && u.startsWith("http"));

    if (!allUrls.length) return;
    setSharing(true);

    try {
      const files = await Promise.all(
        allUrls.map(async (url, i) => {
          const res = await fetch(url);
          const blob = await res.blob();
          const ext = url.split(".").pop().split(/\?|#/)[0].toLowerCase() || "jpg";
          const name = `${item?.name?.replace(/\s+/g, "_") || "asset"}_${i + 1}.${ext}`;
          return new File([blob], name, { type: blob.type });
        })
      );
      if (navigator.canShare && navigator.canShare({ files })) {
        await navigator.share({ title: `${item?.name} – Marketing Assets`, files });
        return;
      }
      if (navigator.share) {
        await navigator.share({ title: `${item?.name} – Marketing Assets`, text: allUrls.join("\n") });
        return;
      }
      await navigator.clipboard.writeText(allUrls.join("\n"));
      alert("✅ All links copied to clipboard!");
    } catch (err) {
      if (err.name === "AbortError") return;
      try {
        if (navigator.share) {
          await navigator.share({ title: `${item?.name}`, text: allUrls.join("\n") });
        } else {
          await navigator.clipboard.writeText(allUrls.join("\n"));
          alert("✅ Links copied to clipboard!");
        }
      } catch (_) {}
    } finally {
      setSharing(false);
    }
  };

  return (
    <>
      <div
        className={`group relative flex flex-col overflow-hidden rounded-3xl border-2 bg-white shadow-sm transition-all duration-300 cursor-pointer
          hover:shadow-xl
          ${isSelected
            ? "border-blue-600"
            : "border-gray-200 hover:border-gray-300"
          }
          ${!totalAssets && !isLoading && !isFetching ? "hidden" : ""}
        `}
        onClick={handleCardClick}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchMove={handleTouchEnd}
        onContextMenu={(e) => { e.preventDefault(); onLongPress(item.id); }}
      >
        {/* ✅ Checkbox top-left */}
        <div
          onClick={(e) => { e.stopPropagation(); onSelect(item.id); }}
          className={`absolute top-3 left-3 z-20 w-5 h-5 rounded-full border-2
            flex items-center justify-center cursor-pointer transition-all duration-200
            ${isSelected
              ? "bg-blue-600 border-blue-600 opacity-100"
              : "bg-white/80 border-gray-400 opacity-0 group-hover:opacity-100"
            }`}
        >
          {isSelected && (
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>

        {/* Image */}
        <div className="relative h-40 overflow-hidden">
          <img
            src={item?.hero_image_url}
            alt={item?.name}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
            <ArrowUpRight className="w-3.5 h-3.5 text-white" />
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold tracking-tight truncate pr-2">{item?.name}</h3>
              <span className="text-xs font-medium text-white/80 shrink-0">
                {isLoading || isFetching ? (
                  <CircularSpiner w={16} h={16} c="#ffffff" sw={2} />
                ) : totalAssets ? (
                  totalAssets + " Assets"
                ) : (
                  ""
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <span className="font-gotham text-[10px] text-gray-400 uppercase tracking-wider">
              Status
            </span>
            <span className={`font-gotham text-[10px] font-semibold px-2.5 py-1 rounded-full ${statusClass}`}>
              {item?.project_status}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {/* ✅ Sirf yeh modal open karta hai — selection clear bhi */}
            <button
              onClick={handleOpenModal}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-bluetheme px-3 py-2 text-xs font-semibold text-white hover:opacity-90 transition active:scale-95"
            >
              View Collaterals
            </button>

            <button
              onClick={handleQuickShare}
              disabled={sharing || isLoading || isFetching || !totalAssets}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 transition active:scale-95"
            >
              {sharing ? (
                <CircularSpiner w={13} h={13} c="#374151" sw={2} />
              ) : (
                <Share2 size={13} />
              )}
              {sharing ? "Sharing..." : "Quick Share"}
            </button>
          </div>
        </div>
      </div>

      {/* ✅ Modal close hone pe kuch nahi — selection already clear hai */}
      {modalOpen && (
        <CollateralModal
          item={item}
          assets={projectAssets}
          isLoading={isLoading || isFetching}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
}




// import { ArrowUpRight, Share2, CheckCircle2 } from "lucide-react";
// import { useState, useRef, useEffect } from "react";
// import { useProjectAssets } from "../../../../hooks/projectHooks";
// import { CircularSpiner } from "../../../../components/SpinerLoader";
// import CollateralModal from "./Collateralmodel";

// const STATUS_STYLES = {
//   "ready to move": "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
//   "ready to live": "bg-teal-50 text-teal-700 ring-1 ring-teal-200",
//   "under construction": "bg-sky-50 text-sky-700 ring-1 ring-sky-200",
// };

// export default function MarketingCard({
//   item,
//   isSelected,
//   isSelectionMode,
//   onLongPress,
//   onSelect,
//   onAssetsLoaded,
// }) {
//   const [modalOpen, setModalOpen] = useState(false);
//   const [sharing, setSharing] = useState(false);
//   const longPressTimer = useRef(null);

//   const {
//     data: projectAssets,
//     isLoading,
//     isFetching,
//   } = useProjectAssets({ projectId: item?.id });

//   const statusKey = item?.project_status?.toLowerCase() ?? "";
//   const statusClass =
//     STATUS_STYLES[statusKey] ?? "bg-gray-50 text-gray-600 ring-1 ring-gray-200";

//   const totalAssets = projectAssets?.count?.total || 0;

//   useEffect(() => {
//     if (projectAssets && onAssetsLoaded) {
//       const urls = [
//         ...(projectAssets?.creatives || []),
//         ...(projectAssets?.videos || []),
//         ...(projectAssets?.emailer || []),
//         ...(projectAssets?.captions || []),
//         ...(projectAssets?.["e-flyer"] || []),
//       ].filter((u) => typeof u === "string" && u.startsWith("http"));
//       onAssetsLoaded(item.id, urls);
//     }
//   }, [projectAssets]);

//   // Long press
//   const handleMouseDown = () => {
//     longPressTimer.current = setTimeout(() => onLongPress(item.id), 600);
//   };
//   const handleMouseUp = () => clearTimeout(longPressTimer.current);
//   const handleTouchStart = () => {
//     longPressTimer.current = setTimeout(() => onLongPress(item.id), 600);
//   };
//   const handleTouchEnd = () => clearTimeout(longPressTimer.current);

//   // ✅ Card click = select/deselect hamesha
//   const handleCardClick = () => {
//     onSelect(item.id);
//   };

//   const handleQuickShare = async (e) => {
//     e.stopPropagation();
//     if (sharing) return;
//     const allUrls = [
//       ...(projectAssets?.creatives || []),
//       ...(projectAssets?.videos || []),
//       ...(projectAssets?.emailer || []),
//       ...(projectAssets?.captions || []),
//       ...(projectAssets?.["e-flyer"] || []),
//     ].filter((u) => typeof u === "string" && u.startsWith("http"));
//     if (!allUrls.length) return;
//     setSharing(true);
//     try {
//       const files = await Promise.all(
//         allUrls.map(async (url, i) => {
//           const res = await fetch(url);
//           const blob = await res.blob();
//           const ext = url.split(".").pop().split(/\?|#/)[0].toLowerCase() || "jpg";
//           const name = `${item?.name?.replace(/\s+/g, "_") || "asset"}_${i + 1}.${ext}`;
//           return new File([blob], name, { type: blob.type });
//         })
//       );
//       if (navigator.canShare && navigator.canShare({ files })) {
//         await navigator.share({ title: `${item?.name} – Marketing Assets`, files });
//         return;
//       }
//       if (navigator.share) {
//         await navigator.share({ title: `${item?.name} – Marketing Assets`, text: allUrls.join("\n") });
//         return;
//       }
//       await navigator.clipboard.writeText(allUrls.join("\n"));
//       alert("✅ All links copied to clipboard!");
//     } catch (err) {
//       if (err.name === "AbortError") return;
//       try {
//         if (navigator.share) {
//           await navigator.share({ title: `${item?.name}`, text: allUrls.join("\n") });
//         } else {
//           await navigator.clipboard.writeText(allUrls.join("\n"));
//           alert("✅ Links copied to clipboard!");
//         }
//       } catch (_) {}
//     } finally {
//       setSharing(false);
//     }
//   };

//   return (
//     <>
//       <div
//         className={`group relative flex flex-col overflow-hidden rounded-3xl border-2 bg-white shadow-sm transition-all duration-300 cursor-pointer
//     hover:shadow-xl
//     ${isSelected
//       ? "border-blue-600"
//       : "border-gray-200 hover:border-gray-300"
//     }
//     ${!totalAssets && !isLoading && !isFetching ? "hidden" : ""}
//         `}
//         onClick={handleCardClick}
//         onMouseDown={handleMouseDown}
//         onMouseUp={handleMouseUp}
//         onMouseLeave={handleMouseUp}
//         onTouchStart={handleTouchStart}
//         onTouchEnd={handleTouchEnd}
//         onTouchMove={handleTouchEnd}
//         onContextMenu={(e) => { e.preventDefault(); onLongPress(item.id); }}
//       >
//         {/* ✅ Left color bar — selected indicator */}
//         <div
//           className={`w-1.5 shrink-0 transition-all duration-300 rounded-l-3xl
//             ${isSelected ? "bg-blue-500" : "bg-transparent group-hover:bg-gray-200"}
//           `}
//         />

//         {/* ✅ Checkbox top-left */}
//         <div
//           onClick={(e) => { e.stopPropagation(); onSelect(item.id); }}
//           className={`absolute top-3 left-4 z-20 w-5 h-5 rounded-full border-2 
//             flex items-center justify-center cursor-pointer transition-all duration-200
//             ${isSelected
//               ? "bg-blue-500 border-blue-500"
//               : "bg-white/80 border-gray-400 opacity-0 group-hover:opacity-100"
//             }`}
//         >
//           {isSelected && (
//             <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
//               <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
//             </svg>
//           )}
//         </div>

//         {/* Selected blue overlay */}
//         {isSelected && (
//           <div className="absolute inset-0 bg-blue-500/5 z-10 pointer-events-none rounded-3xl" />
//         )}

//         {/* Main content */}
//         <div className="flex flex-col flex-1 min-w-0">
//           {/* Image */}
//           <div className="relative h-40 overflow-hidden">
//             <img
//               src={item?.hero_image_url}
//               alt={item?.name}
//               referrerPolicy="no-referrer"
//               className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

//             <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
//               <ArrowUpRight className="w-3.5 h-3.5 text-white" />
//             </div>

//             <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
//               <div className="flex items-center justify-between">
//                 <h3 className="text-base font-bold tracking-tight truncate pr-2">{item?.name}</h3>
//                 <span className="text-xs font-medium text-white/80 shrink-0">
//                   {isLoading || isFetching ? (
//                     <CircularSpiner w={16} h={16} c="#ffffff" sw={2} />
//                   ) : totalAssets ? (
//                     totalAssets + " Assets"
//                   ) : (
//                     ""
//                   )}
//                 </span>
//               </div>
//             </div>
//           </div>

//           {/* Content */}
//           <div className="p-4 flex flex-col gap-3">
//             {/* Status */}
//             <div className="flex justify-between items-center">
//               <span className="font-gotham text-[10px] text-gray-400 uppercase tracking-wider">
//                 Status
//               </span>
//               <span className={`font-gotham text-[10px] font-semibold px-2.5 py-1 rounded-full ${statusClass}`}>
//                 {item?.project_status}
//               </span>
//             </div>

//             {/* Buttons */}
//             <div className="grid grid-cols-2 gap-2">
//               {/* ✅ Sirf yeh modal open karta hai */}
//               <button
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   setModalOpen(true);
//                 }}
//                 className="flex items-center justify-center gap-1.5 rounded-xl bg-bluetheme px-3 py-2 text-xs font-semibold text-white hover:opacity-90 transition"
//               >
//                 View Collaterals
//               </button>

//               <button
//                 onClick={handleQuickShare}
//                 disabled={sharing || isLoading || isFetching || !totalAssets}
//                 className="flex items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 transition"
//               >
//                 {sharing ? (
//                   <CircularSpiner w={13} h={13} c="#374151" sw={2} />
//                 ) : (
//                   <Share2 size={13} />
//                 )}
//                 {sharing ? "Sharing..." : "Quick Share"}
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {modalOpen && (
//         <CollateralModal
//           item={item}
//           assets={projectAssets}
//           isLoading={isLoading || isFetching}
//           onClose={() => setModalOpen(false)}
//         />
//       )}
//     </>
//   );
// }

// import { MapPin, ArrowUpRight, Share2, Images } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import { useProjectAssets } from "../../../../hooks/projectHooks";
// import { CircularSpiner } from "../../../../components/SpinerLoader";

// const STATUS_STYLES = {
//   "ready to move": "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
//   "ready to live": "bg-teal-50 text-teal-700 ring-1 ring-teal-200",
//   "under construction": "bg-sky-50 text-sky-700 ring-1 ring-sky-200",
// };

// export default function MarketingCard({ item }) {
//   const nav = useNavigate();

//   const {
//     data: projectAssests = [],
//     isLoading,
//     isFetching,
//     isError,
//   } = useProjectAssets({ projectId: item?.id, staleTime: 0 });

//   console.log("Assets for project", item?.name, ":", projectAssests);

//   const statusKey = item?.project_status?.toLowerCase() ?? "";
//   const statusClass =
//     STATUS_STYLES[statusKey] ?? "bg-gray-50 text-gray-600 ring-1 ring-gray-200";

//   const totalAssests = projectAssests?.count?.total || 0;

//   return (
//     <div
//       className={`group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl ${!totalAssests && "hidden"}`}
//     >
//       {/* Image */}
//       <div className="relative h-43 overflow-hidden">
//         <img
//           src={item?.hero_image_url}
//           alt={item?.name}
//           referrerPolicy="no-referrer"
//           className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
//         />

//         <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />

//         {/* floating arrow */}
//         <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
//           <ArrowUpRight className="w-3.5 h-3.5 text-white" />
//         </div>

//         {/* bottom overlay content */}
//         <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
//           <div className=" flex items-center justify-between">
//             <h3 className="text-lg font-bold tracking-tight">{item?.name}</h3>
//             <span className="text-xs font-medium text-white/80">
//               {isLoading || isFetching ? (
//                 <CircularSpiner w={16} h={16} c="#ffffff" sw={2} />
//               ) : totalAssests ? (
//                 totalAssests + " Assets"
//               ) : (
//                 ""
//               )}
//             </span>
//           </div>
//         </div>
//       </div>

//       {/* Content */}
//       <div className="p-4">
//         <div className="flex justify-between items-center pb-3 border-b border-gray-100 mb-3">
//           <span className="font-gotham text-[10px] text-gray-400 uppercase tracking-wider">
//             Status
//           </span>
//           <span
//             className={`font-gotham text-[10px] font-semibold px-2.5 py-1 rounded-full ${statusClass}`}
//           >
//             {item?.project_status}
//           </span>
//         </div>

//         {/* Buttons */}
//         <div className="grid grid-cols-2 gap-3">
//           <button
//             onClick={() => nav(`/project/${item?.id}`)}
//             className="flex items-center justify-center gap-2 rounded-xl bg-bluetheme px-4 py-2 text-xs font-semibold text-white "
//           >
//             View Collaterals
//           </button>

//           <button className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2 text-xs font-semibold text-gray-700">
//             Quick Share
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }