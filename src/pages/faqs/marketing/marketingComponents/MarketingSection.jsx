// import MarketingCard from "./MarketingCard";

// const MarketingSection = ({ projects }) => {
//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
//       {projects.map((item, index) => (
//         <MarketingCard key={index} item={item} />
//       ))}
//     </div>
//   );
// };
// export default MarketingSection;


import { useState, useRef } from "react";
import { Download, Share2, X } from "lucide-react";
import MarketingCard from "./MarketingCard";

const MarketingSection = ({ projects }) => {
  const [selectedProjects, setSelectedProjects] = useState([]);
  const [downloading, setDownloading] = useState(false);
  const [bulkSharing, setBulkSharing] = useState(false);
  const assetsMapRef = useRef({});

  const isSelectionMode = selectedProjects.length > 0;

  const handleAssetsLoaded = (projectId, urls) => {
    assetsMapRef.current[projectId] = urls;
  };

  const handleLongPress = (id) => {
    setSelectedProjects((prev) =>
      prev.includes(id) ? prev : [...prev, id]
    );
  };

  const handleSelect = (id) => {
    setSelectedProjects((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const clearSelection = () => setSelectedProjects([]);

  const getSelectedUrls = () => {
    let allUrls = [];
    for (const id of selectedProjects) {
      const urls = assetsMapRef.current[id] || [];
      allUrls.push(...urls);
    }
    return allUrls;
  };
const handleBulkDownload = async () => {
  if (!selectedProjects.length) return;
  setDownloading(true);
  try {
    const allUrls = getSelectedUrls();
    if (!allUrls.length) { alert("No assets found."); return; }

    for (const url of allUrls) {
      try {
        const res = await fetch(url);
        const blob = await res.blob();
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = blobUrl;
        a.download = url.split("/").pop().split("?")[0] || "asset";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(blobUrl);
        await new Promise((r) => setTimeout(r, 500));
      } catch (_) {}
    }

    alert(`✅ ${allUrls.length} files downloaded!`);
  } catch (_) {
    alert("Download failed.");
  } finally {
    setDownloading(false);
  }
};

  const handleBulkShare = async () => {
    if (!selectedProjects.length) return;
    setBulkSharing(true);
    try {
      const allUrls = getSelectedUrls();
      if (!allUrls.length) { alert("No assets found."); return; }
      try {
        const files = await Promise.all(
          allUrls.map(async (url, i) => {
            const res = await fetch(url);
            const blob = await res.blob();
            const ext = url.split(".").pop().split(/\?|#/)[0].toLowerCase() || "jpg";
            return new File([blob], `asset_${i + 1}.${ext}`, { type: blob.type });
          })
        );
        if (navigator.canShare && navigator.canShare({ files })) {
          await navigator.share({ title: "Marketing Assets", files });
          return;
        }
      } catch (_) {}
      if (navigator.share) {
        await navigator.share({ title: "Marketing Assets", text: allUrls.join("\n") });
      } else {
        await navigator.clipboard.writeText(allUrls.join("\n"));
        alert("✅ All links copied to clipboard!");
      }
    } catch (err) {
      if (err.name !== "AbortError") alert("Share failed.");
    } finally {
      setBulkSharing(false);
    }
  };

  return (
    <div className="relative">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 pb-28">
        {projects.map((item) => (
          <MarketingCard
            key={item.id}
            item={item}
            isSelected={selectedProjects.includes(item.id)}
            isSelectionMode={isSelectionMode}
            onLongPress={handleLongPress}
            onSelect={handleSelect}
            onAssetsLoaded={handleAssetsLoaded}
          />
        ))}
      </div>

      {/* ✅ Responsive footer — kisi bhi screen pe break nahi hoga */}
      {isSelectionMode && (
        <div className="fixed bottom-4 left-0 right-0 z-50 flex justify-center px-4">
          <div className="flex items-center gap-2 bg-white rounded-2xl shadow-2xl border border-gray-200 px-3 py-2.5 w-full max-w-sm">
            
            {/* X button */}
            <button
              onClick={clearSelection}
              className="w-8 h-8 shrink-0 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 transition"
            >
              <X size={16} className="text-gray-600" />
            </button>

            {/* Selected count */}
            {/* <span className="text-xs font-semibold text-gray-500 shrink-0">
              {selectedProjects.length} selected
            </span> */}

          {/* Download button */}
<button
  onClick={handleBulkDownload}
  disabled={downloading || bulkSharing}
  className="flex flex-1 items-center justify-center gap-1.5 bg-bluetheme text-white rounded-xl px-3 py-2 text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition active:scale-95 active:opacity-80"
>
  {downloading ? (
    <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin shrink-0" />
  ) : (
    <Download size={14} className="shrink-0" />
  )}
  <span className="truncate">
    {downloading ? "Downloading..." : "Download Selected"}
  </span>
</button>

{/* Share button */}
<button
  onClick={handleBulkShare}
  disabled={downloading || bulkSharing}
  className="flex flex-1 items-center justify-center gap-1.5 bg-gray-100 text-gray-800 rounded-xl px-3 py-2 text-xs font-semibold border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition active:scale-95 active:opacity-80"
>
  {bulkSharing ? (
    <span className="w-3.5 h-3.5 border-2 border-gray-600 border-t-transparent rounded-full animate-spin shrink-0" />
  ) : (
    <Share2 size={14} className="shrink-0" />
  )}
  <span className="truncate">
    {bulkSharing ? "Sharing..." : "Share Selected"}
  </span>
</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarketingSection;





// import { useState, useRef, useEffect } from "react";
// import { Download, Share2, X } from "lucide-react";
// import MarketingCard from "./MarketingCard";

// const MarketingSection = ({ projects }) => {
//   const [selectedProjects, setSelectedProjects] = useState([]);
//   const [downloading, setDownloading] = useState(false);
//   const [bulkSharing, setBulkSharing] = useState(false);
//   const assetsMapRef = useRef({});
//   const containerRef = useRef(null);

//   const isSelectionMode = selectedProjects.length > 0;

//   const handleAssetsLoaded = (projectId, urls) => {
//     assetsMapRef.current[projectId] = urls;
//   };

//   const handleLongPress = (id) => {
//     setSelectedProjects((prev) =>
//       prev.includes(id) ? prev : [...prev, id]
//     );
//   };

//   const handleSelect = (id) => {
//     setSelectedProjects((prev) =>
//       prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
//     );
//   };

//   const clearSelection = () => setSelectedProjects([]);

//   // ✅ Escape key se selection clear
//   useEffect(() => {
//     const handleKeyDown = (e) => {
//       if (e.key === "Escape") clearSelection();
//     };
//     window.addEventListener("keydown", handleKeyDown);
//     return () => window.removeEventListener("keydown", handleKeyDown);
//   }, []);

//   const getSelectedUrls = () => {
//     let allUrls = [];
//     for (const id of selectedProjects) {
//       const urls = assetsMapRef.current[id] || [];
//       allUrls.push(...urls);
//     }
//     return allUrls;
//   };

//   const handleBulkDownload = async () => {
//     if (!selectedProjects.length) return;
//     setDownloading(true);
//     try {
//       const allUrls = getSelectedUrls();
//       if (!allUrls.length) { alert("No assets found."); return; }

//       for (const url of allUrls) {
//         try {
//           const res = await fetch(url);
//           const blob = await res.blob();
//           const blobUrl = URL.createObjectURL(blob);
//           const a = document.createElement("a");
//           a.href = blobUrl;
//           a.download = url.split("/").pop().split("?")[0] || "asset";
//           document.body.appendChild(a);
//           a.click();
//           document.body.removeChild(a);
//           URL.revokeObjectURL(blobUrl);
//           await new Promise((r) => setTimeout(r, 500));
//         } catch (_) {}
//       }
//       alert(`✅ ${allUrls.length} files downloaded!`);
//     } catch (_) {
//       alert("Download failed.");
//     } finally {
//       setDownloading(false);
//     }
//   };

//   const handleBulkShare = async () => {
//     if (!selectedProjects.length) return;
//     setBulkSharing(true);
//     try {
//       const allUrls = getSelectedUrls();
//       if (!allUrls.length) { alert("No assets found."); return; }
//       try {
//         const files = await Promise.all(
//           allUrls.map(async (url, i) => {
//             const res = await fetch(url);
//             const blob = await res.blob();
//             const ext = url.split(".").pop().split(/\?|#/)[0].toLowerCase() || "jpg";
//             return new File([blob], `asset_${i + 1}.${ext}`, { type: blob.type });
//           })
//         );
//         if (navigator.canShare && navigator.canShare({ files })) {
//           await navigator.share({ title: "Marketing Assets", files });
//           return;
//         }
//       } catch (_) {}
//       if (navigator.share) {
//         await navigator.share({ title: "Marketing Assets", text: allUrls.join("\n") });
//       } else {
//         await navigator.clipboard.writeText(allUrls.join("\n"));
//         alert("✅ All links copied to clipboard!");
//       }
//     } catch (err) {
//       if (err.name !== "AbortError") alert("Share failed.");
//     } finally {
//       setBulkSharing(false);
//     }
//   };

//   return (
//     <div className="relative" ref={containerRef}>
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 pb-28">
//         {projects.map((item) => (
//           <MarketingCard
//             key={item.id}
//             item={item}
//             isSelected={selectedProjects.includes(item.id)}
//             isSelectionMode={isSelectionMode}
//             onLongPress={handleLongPress}
//             onSelect={handleSelect}
//             onAssetsLoaded={handleAssetsLoaded}
//             onModalOpen={clearSelection} // ✅ modal open hone pe selection clear
//           />
//         ))}
//       </div>

//       {isSelectionMode && (
//         <div className="fixed bottom-4 left-0 right-0 z-50 flex justify-center px-4">
//           <div className="flex items-center gap-2 bg-white rounded-2xl shadow-2xl border border-gray-200 px-3 py-2.5 w-full max-w-sm">

//             <button
//               onClick={clearSelection}
//               className="w-8 h-8 shrink-0 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 transition active:scale-95"
//             >
//               <X size={16} className="text-gray-600" />
//             </button>

//             {/* <span className="text-xs font-semibold text-gray-500 shrink-0">
//               {selectedProjects.length} selected
//             </span> */}

//             <button
//               onClick={handleBulkDownload}
//               disabled={downloading || bulkSharing}
//               className="flex flex-1 items-center justify-center gap-1.5 bg-bluetheme text-white rounded-xl px-3 py-2 text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition active:scale-95 active:opacity-80"
//             >
//               {downloading ? (
//                 <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin shrink-0" />
//               ) : (
//                 <Download size={14} className="shrink-0" />
//               )}
//               <span className="truncate">
//                 {downloading ? "Downloading..." : "Download Selected"}
//               </span>
//             </button>

//             <button
//               onClick={handleBulkShare}
//               disabled={downloading || bulkSharing}
//               className="flex flex-1 items-center justify-center gap-1.5 bg-gray-100 text-gray-800 rounded-xl px-3 py-2 text-xs font-semibold border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition active:scale-95 active:opacity-80"
//             >
//               {bulkSharing ? (
//                 <span className="w-3.5 h-3.5 border-2 border-gray-600 border-t-transparent rounded-full animate-spin shrink-0" />
//               ) : (
//                 <Share2 size={14} className="shrink-0" />
//               )}
//               <span className="truncate">
//                 {bulkSharing ? "Sharing..." : "Share Selected"}
//               </span>
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default MarketingSection;
