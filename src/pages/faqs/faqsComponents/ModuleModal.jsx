// // import { X, FileText, Eye, Download, ChevronRight, Search } from "lucide-react";
// // import { useState } from "react";

// // const ModuleModal = ({ mod, Icon, onClose, pdfs = [] }) => {
// //   const [selectedPdf, setSelectedPdf] = useState(pdfs[0] || null);
// //   const [search, setSearch] = useState("");

// //   const filteredPdfs = pdfs.filter((pdf) =>
// //     pdf.name.toLowerCase().includes(search.toLowerCase()),
// //   );

// //   return (
// //     <div
// //       className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40"
// //       onClick={(e) => e.target === e.currentTarget && onClose()}
// //     >
// //       <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden">
// //         {/* Header */}
// //         <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 shrink-0">
// //           <div className="flex items-center gap-3">
// //             <div
// //               className={`w-9 h-9 rounded-lg flex items-center justify-center ${mod.iconBg}`}
// //             >
// //               <Icon size={17} className={mod.iconColor} />
// //             </div>
// //             <div>
// //               <p className="text-sm font-semibold text-gray-800">{mod.name}</p>
// //               <p className="text-xs text-gray-400">{pdfs.length} documents</p>
// //             </div>
// //           </div>
// //           <button
// //             onClick={onClose}
// //             className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200
// //               flex items-center justify-center transition-colors"
// //           >
// //             <X size={15} className="text-gray-500" />
// //           </button>
// //         </div>

// //         {pdfs.length === 0 ? (
// //           <div className="flex-1 flex items-center justify-center">
// //             <p className="text-sm text-gray-400">No documents available</p>
// //           </div>
// //         ) : (
// //           <div className="flex flex-1 min-h-0">
// //             {/* LEFT — PDF List */}
// //             <div className="w-75 shrink-0 border-r border-gray-100 flex flex-col">
// //               {/* Search */}
// //               <div className="px-3 py-3 border-b border-gray-100">
// //                 <div
// //                   className="flex items-center gap-2 bg-gray-50 border border-gray-200
// //                   rounded-lg px-3 py-2"
// //                 >
// //                   <Search size={13} className="text-gray-400 shrink-0" />
// //                   <input
// //                     type="text"
// //                     placeholder="Search documents..."
// //                     value={search}
// //                     onChange={(e) => setSearch(e.target.value)}
// //                     className="flex-1 bg-transparent text-xs text-gray-700
// //                       placeholder-gray-400 outline-none"
// //                   />
// //                 </div>
// //               </div>

// //               <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest px-4 py-3">
// //                 Documents
// //               </p>

// //               <div className="flex-1 overflow-y-auto scrollbar-hide">
// //                 {filteredPdfs.length === 0 ? (
// //                   <p className="text-xs text-gray-400 text-center py-8">
// //                     No results for "{search}"
// //                   </p>
// //                 ) : (
// //                   filteredPdfs.map((pdf) => {
// //                     const isSelected = selectedPdf?.id === pdf.id;
// //                     return (
// //                       <button
// //                         key={pdf.id}
// //                         onClick={() => setSelectedPdf(pdf)}
// //                         className={`w-full text-left px-4 py-3 flex items-center gap-3
// //                           transition-colors border-l-2 ${
// //                             isSelected
// //                               ? "bg-blue-50 border-l-[#1a2248]"
// //                               : "border-l-transparent hover:bg-gray-50"
// //                           }`}
// //                       >
// //                         <div
// //                           className={`mt-0.5 w-8 h-8 rounded-lg flex items-center
// //                           justify-center shrink-0 ${isSelected ? "bg-bluetheme" : "bg-gray-100"}`}
// //                         >
// //                           <FileText
// //                             size={14}
// //                             className={
// //                               isSelected ? "text-white" : "text-gray-400"
// //                             }
// //                           />
// //                         </div>
// //                         <div className="flex-1 min-w-0">
// //                           <p
// //                             className={`text-xs font-medium leading-snug truncate
// //                             ${isSelected ? "text-[#1a2248]" : "text-gray-700"}`}
// //                           >
// //                             {pdf.name}
// //                           </p>
// //                         </div>
// //                         {isSelected && (
// //                           <ChevronRight
// //                             size={13}
// //                             className="text-[#1a2248] mt-1 shrink-0"
// //                           />
// //                         )}
// //                       </button>
// //                     );
// //                   })
// //                 )}
// //               </div>
// //             </div>

// //             {/* RIGHT — PDF Viewer */}
// //             <div className="flex-1 flex flex-col min-w-0">
// //               <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-100 bg-gray-50 shrink-0">
// //                 <div className="flex items-center gap-2">
// //                   <FileText size={14} className="text-gray-400" />
// //                   <p className="text-xs font-medium text-gray-600 truncate max-w-xs">
// //                     {selectedPdf?.name}
// //                   </p>
// //                 </div>
// //                 <div className="flex items-center gap-2">
// //                   <button
// //                     onClick={() => window.open(selectedPdf?.url, "_blank")}
// //                     className="flex items-center gap-1.5 text-xs text-gray-500
// //                       hover:text-[#1a2248] border border-gray-200 rounded-lg px-3 py-1.5
// //                       hover:border-[#1a2248] transition-colors bg-white"
// //                   >
// //                     <Eye size={12} />
// //                     Open
// //                   </button>
// //                   <button
// //                     onClick={() => {
// //                       const link = document.createElement("a");
// //                       link.href = selectedPdf?.url;
// //                       link.download = selectedPdf?.name;
// //                       link.target = "_blank";
// //                       document.body.appendChild(link);
// //                       link.click();
// //                       document.body.removeChild(link);
// //                     }}
// //                     className="flex items-center gap-1.5 text-xs text-white
// //                       bg-bluetheme rounded-lg px-3 py-1.5 hover:bg-[#2a3460]
// //                       transition-colors"
// //                   >
// //                     <Download size={12} />
// //                     Download
// //                   </button>
// //                 </div>
// //               </div>

// //               <div className="flex-1 min-h-0 bg-gray-100">
// //                 <iframe
// //                   key={selectedPdf?.id}
// //                   src={selectedPdf?.url}
// //                   className="w-full h-full border-none"
// //                   title={selectedPdf?.name}
// //                 />
// //               </div>
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default ModuleModal;

// import { X, FileText, Eye, Download, ChevronRight, Search } from "lucide-react";
// import { useState } from "react";

// const ModuleModal = ({ mod, Icon, onClose, pdfs = [] }) => {
//   const [selectedPdf, setSelectedPdf] = useState(pdfs[0] || null);
//   const [search, setSearch] = useState("");

//   const filteredPdfs = pdfs.filter((pdf) =>
//     pdf.name.toLowerCase().includes(search.toLowerCase()),
//   );

//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
//       onClick={(e) => e.target === e.currentTarget && onClose()}
//     >
//       <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden">
//         {/* Header — RaiseBill jaisa gradient */}
//         <div
//           className="flex items-center justify-between px-6 py-4 rounded-t-2xl shrink-0"
//           style={{
//             background:
//               "linear-gradient(135deg, #1e3a5f 0%, #2d5a8e 60%, #3b7dd8 100%)",
//           }}
//         >
//           <div className="flex items-center gap-3">
//             <div className="p-2 bg-white/10 rounded-xl">
//               <Icon size={18} className="text-white" />
//             </div>
//             <div>
//               <h2 className="text-white font-playfair font-bold text-base tracking-wide">
//                 {mod.name}
//               </h2>
//               <p className="text-blue-200 text-xs mt-0.5">
//                 {pdfs.length} documents available
//               </p>
//             </div>
//           </div>
//           <button
//             onClick={onClose}
//             className="p-1.5 hover:bg-white/20 rounded-lg transition"
//           >
//             <X size={18} className="text-white" />
//           </button>
//         </div>

//         {pdfs.length === 0 ? (
//           <div className="flex-1 flex items-center justify-center">
//             <p className="text-sm text-gray-400">No documents available</p>
//           </div>
//         ) : (
//           <div className="flex flex-1 min-h-0">
//             {/* LEFT — PDF List */}
//             <div className="w-72 shrink-0 border-r border-gray-100 flex flex-col bg-white">
//               {/* Section header — orange accent jaisa RaiseBill */}
//               <div className="flex items-center gap-2 px-4 pt-4 pb-3 border-b border-gray-100">
//                 <FileText className="w-4 h-4 text-orange-500" />
//                 <span className="text-xs font-bold tracking-widest uppercase text-orange-500">
//                   Documents
//                 </span>
//               </div>

//               {/* Search */}
//               <div className="px-3 py-2.5 border-b border-gray-100">
//                 <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
//                   <Search size={13} className="text-gray-400 shrink-0" />
//                   <input
//                     type="text"
//                     placeholder="Search documents..."
//                     value={search}
//                     onChange={(e) => setSearch(e.target.value)}
//                     className="flex-1 bg-transparent text-xs text-gray-700
//                       placeholder-gray-400 outline-none"
//                   />
//                 </div>
//               </div>

//               {/* List */}
//               <div className="flex-1 overflow-y-auto scrollbar-hide">
//                 {filteredPdfs.length === 0 ? (
//                   <p className="text-xs text-gray-400 text-center py-8 italic">
//                     No results for "{search}"
//                   </p>
//                 ) : (
//                   filteredPdfs.map((pdf) => {
//                     const isSelected = selectedPdf?.id === pdf.id;
//                     return (
//                       <button
//                         key={pdf.id}
//                         onClick={() => setSelectedPdf(pdf)}
//                         className={`w-full text-left px-4 py-3 flex items-center gap-3
//                           transition-colors border-l-2 ${
//                             isSelected
//                               ? "bg-blue-50 border-l-[#1e3a5f]"
//                               : "border-l-transparent hover:bg-gray-50"
//                           }`}
//                       >
//                         <div
//                           className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0
//                           ${isSelected ? "bg-bluetheme" : "bg-gray-100"}`}
//                         >
//                           <FileText
//                             size={14}
//                             className={
//                               isSelected ? "text-white" : "text-gray-400"
//                             }
//                           />
//                         </div>
//                         <div className="flex-1 min-w-0">
//                           <p
//                             className={`text-xs font-semibold leading-snug truncate
//                             ${isSelected ? "text-[#1e3a5f]" : "text-gray-700"}`}
//                           >
//                             {pdf.name}
//                           </p>
//                         </div>
//                         {isSelected && (
//                           <ChevronRight
//                             size={13}
//                             className="text-[#1e3a5f] shrink-0"
//                           />
//                         )}
//                       </button>
//                     );
//                   })
//                 )}
//               </div>
//             </div>

//             {/* RIGHT — PDF Viewer */}
//             <div className="flex-1 flex flex-col min-w-0">
//               {/* Toolbar */}
//               <div
//                 className="flex items-center justify-between px-4 py-2.5
//                 border-b border-gray-100 bg-gray-50 shrink-0"
//               >
//                 <div className="flex items-center gap-2">
//                   <FileText size={14} className="text-gray-400" />
//                   <p className="text-xs font-semibold text-gray-600 truncate max-w-xs">
//                     {selectedPdf?.name}
//                   </p>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <button
//                     onClick={() => window.open(selectedPdf?.url, "_blank")}
//                     className="flex items-center gap-1.5 text-xs font-semibold text-gray-600
//                       hover:text-[#1e3a5f] border border-gray-200 rounded-xl px-3 py-2
//                       hover:border-[#1e3a5f] transition-colors bg-white"
//                   >
//                     <Eye size={12} />
//                     Open
//                   </button>
//                   <button
//                     onClick={() => {
//                       const link = document.createElement("a");
//                       link.href = selectedPdf?.url;
//                       link.download = selectedPdf?.name;
//                       link.target = "_blank";
//                       document.body.appendChild(link);
//                       link.click();
//                       document.body.removeChild(link);
//                     }}
//                     className="flex items-center gap-1.5 text-xs font-semibold text-white
//                       rounded-xl px-3 py-2 transition-colors shadow-sm"
//                     style={{
//                       background:
//                         "linear-gradient(135deg, #1e3a5f 0%, #3b7dd8 100%)",
//                     }}
//                   >
//                     <Download size={12} />
//                     Download
//                   </button>
//                 </div>
//               </div>

//               {/* iFrame */}
//               <div className="flex-1 min-h-0 bg-gray-100">
//                 <iframe
//                   key={selectedPdf?.id}
//                   src={selectedPdf?.url}
//                   className="w-full h-full border-none"
//                   title={selectedPdf?.name}
//                 />
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ModuleModal;

import {
  X,
  FileText,
  Eye,
  Download,
  ChevronRight,
  Search,
  ArrowLeft,
} from "lucide-react";
import { useState } from "react";

const ModuleModal = ({ mod, Icon, onClose, pdfs = [] }) => {
  const [selectedPdf, setSelectedPdf] = useState(pdfs[0] || null);
  const [search, setSearch] = useState("");
  const [showList, setShowList] = useState(false); // mobile pe list toggle

  const filteredPdfs = pdfs.filter((pdf) =>
    pdf.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl h-[95vh] sm:h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div
          className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 rounded-t-2xl shrink-0"
          style={{
            background:
              "linear-gradient(135deg, #1e3a5f 0%, #2d5a8e 60%, #3b7dd8 100%)",
          }}
        >
          <div className="flex items-center gap-3">
            <div className="p-1.5 sm:p-2 bg-white/10 rounded-xl">
              <Icon size={16} className="text-white" />
            </div>
            <div>
              <h2 className="text-white font-playfair font-bold text-sm sm:text-base tracking-wide">
                {mod.name}
              </h2>
              <p className="text-blue-200 text-xs mt-0.5">
                {pdfs.length} documents available
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Mobile — toggle list button */}
            <button
              onClick={() => setShowList((p) => !p)}
              className="sm:hidden flex items-center gap-1.5 bg-white/10 hover:bg-white/20
                text-white text-xs font-medium px-3 py-1.5 rounded-lg border border-white/20 transition"
            >
              <FileText size={13} />
              {showList ? "View PDF" : "All Files"}
            </button>

            <button
              onClick={onClose}
              className="p-1.5 hover:bg-white/20 rounded-lg transition"
            >
              <X size={18} className="text-white" />
            </button>
          </div>
        </div>

        {pdfs.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-sm text-gray-400">No documents available</p>
          </div>
        ) : (
          <div className="flex flex-1 min-h-0">
            {/* LEFT — PDF List */}
            {/* Desktop: always visible | Mobile: showList toggle */}
            <div
              className={`
              ${showList ? "flex" : "hidden"} sm:flex
              w-full sm:w-72 shrink-0 border-r border-gray-100 flex-col bg-white
              absolute sm:relative inset-0 z-10 sm:z-auto rounded-b-2xl sm:rounded-none
            `}
            >
              {/* Section header */}
              <div className="flex items-center gap-2 px-4 pt-4 pb-3 border-b border-gray-100">
                <FileText className="w-4 h-4 text-orange-500" />
                <span className="text-xs font-bold tracking-widest uppercase text-orange-500">
                  Documents
                </span>
                <span className="ml-auto text-xs text-gray-400">
                  {filteredPdfs.length} files
                </span>
              </div>

              {/* Search */}
              <div className="px-3 py-2.5 border-b border-gray-100">
                <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
                  <Search size={13} className="text-gray-400 shrink-0" />
                  <input
                    type="text"
                    placeholder="Search documents..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="flex-1 bg-transparent text-xs text-gray-700
                      placeholder-gray-400 outline-none"
                  />
                </div>
              </div>

              {/* List */}
              <div className="flex-1 overflow-y-auto scrollbar-hide">
                {filteredPdfs.length === 0 ? (
                  <p className="text-xs text-gray-400 text-center py-8 italic">
                    No results for "{search}"
                  </p>
                ) : (
                  filteredPdfs.map((pdf) => {
                    const isSelected = selectedPdf?.id === pdf.id;
                    return (
                      <button
                        key={pdf.id}
                        onClick={() => {
                          setSelectedPdf(pdf);
                          setShowList(false); // mobile pe select ke baad viewer dikhao
                        }}
                        className={`w-full text-left px-4 py-3 flex items-center gap-3
                          transition-colors border-l-2 ${
                            isSelected
                              ? "bg-blue-50 border-l-[#1e3a5f]"
                              : "border-l-transparent hover:bg-gray-50"
                          }`}
                      >
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0
                          ${isSelected ? "bg-bluetheme" : "bg-gray-100"}`}
                        >
                          <FileText
                            size={14}
                            className={
                              isSelected ? "text-white" : "text-gray-400"
                            }
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p
                            className={`text-xs font-semibold leading-snug truncate
                            ${isSelected ? "text-[#1e3a5f]" : "text-gray-700"}`}
                          >
                            {pdf.name}
                          </p>
                        </div>
                        {isSelected && (
                          <ChevronRight
                            size={13}
                            className="text-[#1e3a5f] shrink-0"
                          />
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* RIGHT — PDF Viewer */}
            <div
              className={`
              flex-1 flex flex-col min-w-0
              ${showList ? "hidden sm:flex" : "flex"}
            `}
            >
              {/* Toolbar */}
              <div
                className="flex items-center justify-between px-3 sm:px-4 py-2.5
                border-b border-gray-100 bg-gray-50 shrink-0 gap-2"
              >
                <div className="flex items-center gap-2 min-w-0">
                  {/* Mobile back button */}
                  <button
                    onClick={() => setShowList(true)}
                    className="sm:hidden w-7 h-7 rounded-lg bg-gray-100 flex items-center
                      justify-center shrink-0"
                  >
                    <ArrowLeft size={13} className="text-gray-500" />
                  </button>
                  <FileText size={14} className="text-gray-400 shrink-0" />
                  <p className="text-xs font-semibold text-gray-600 truncate">
                    {selectedPdf?.name}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => window.open(selectedPdf?.url, "_blank")}
                    className="flex items-center gap-1.5 text-xs font-semibold text-gray-600
                      hover:text-[#1e3a5f] border border-gray-200 rounded-xl px-2.5 sm:px-3 py-1.5
                      hover:border-[#1e3a5f] transition-colors bg-white"
                  >
                    <Eye size={12} />
                    <span className="hidden sm:inline">Open</span>
                  </button>
                  <button
                    onClick={() => {
                      const link = document.createElement("a");
                      link.href = selectedPdf?.url;
                      link.download = selectedPdf?.name;
                      link.target = "_blank";
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                    }}
                    className="flex items-center gap-1.5 text-xs font-semibold text-white
                      rounded-xl px-2.5 sm:px-3 py-1.5 transition-colors shadow-sm"
                    style={{
                      background:
                        "linear-gradient(135deg, #1e3a5f 0%, #3b7dd8 100%)",
                    }}
                  >
                    <Download size={12} />
                    <span className="hidden sm:inline">Download</span>
                  </button>
                </div>
              </div>

              {/* iFrame */}
              <div className="flex-1 min-h-0 bg-gray-100">
                <iframe
                  key={selectedPdf?.id}
                  src={selectedPdf?.url}
                  className="w-full h-full border-none"
                  title={selectedPdf?.name}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ModuleModal;
