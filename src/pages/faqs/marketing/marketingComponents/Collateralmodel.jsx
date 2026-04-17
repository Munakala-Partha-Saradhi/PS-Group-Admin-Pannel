import {
  X,
  FileText,
  Video,
  Mail,
  MessageSquare,
  Download,
  Share2,
  RotateCcw,
  RotateCw,
  ZoomIn,
  ZoomOut,
  CheckCircle2,
  SearchX,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  CheckSquare,
  Square,
} from "lucide-react";
import { useState, useCallback, useEffect, useRef, memo } from "react";

/* ─────────────────────────────────────────────────────────────
   TABS CONFIG
───────────────────────────────────────────────────────────── */
const TABS = [
  { id: "creatives", label: "Creatives", Icon: ImageIcon },
  { id: "videos", label: "Videos", Icon: Video },
  { id: "emailer", label: "Emailer", Icon: Mail },
  { id: "captions", label: "Captions", Icon: MessageSquare },
];

/* ─────────────────────────────────────────────────────────────
   DATA EXTRACTION
───────────────────────────────────────────────────────────── */
const KEY_VARIANTS = {
  creatives: ["creatives", "creative", "images", "image", "photos", "banners"],
  videos: ["videos", "video", "reels"],
  emailer: ["emailer", "emailers", "email", "emails", "mailers"],
  captions: ["captions", "caption", "copy", "text"],
};

function normaliseItem(item, tabId, idx) {
  if (typeof item === "string")
    return { url: item, name: `${tabId}_${idx + 1}` };
  return {
    url: item.url || item.uri || item.src || "",
    name: item.name || item.title || `${tabId}_${idx + 1}`,
    ...item,
  };
}

function extractTabData(assets, tabId) {
  if (!assets) return [];
  const sources = [assets?.data, assets];
  for (const src of sources) {
    if (!src || typeof src !== "object") continue;
    for (const key of KEY_VARIANTS[tabId] || [tabId]) {
      if (Array.isArray(src[key]) && src[key].length > 0)
        return src[key].map((item, i) => normaliseItem(item, tabId, i));
    }
  }
  return [];
}

function extractTotal(assets) {
  return (
    assets?.count?.total ?? assets?.data?.count?.total ?? assets?.total ?? 0
  );
}

/* ─────────────────────────────────────────────────────────────
   DOWNLOAD HELPER — fetch→blob for real local save
───────────────────────────────────────────────────────────── */
async function downloadFile(url, filename) {
  try {
    const res = await fetch(url, { mode: "cors" });
    const blob = await res.blob();
    const href = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement("a"), {
      href,
      download: filename || "asset",
    });
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(href), 1000);
  } catch {
    const a = Object.assign(document.createElement("a"), {
      href: url,
      download: filename || "asset",
      target: "_blank",
    });
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
}

/* ─────────────────────────────────────────────────────────────
   VIDEO THUMBNAIL
───────────────────────────────────────────────────────────── */
const VideoThumbnail = memo(({ url, isActive }) => {
  const [thumb, setThumb] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!url) return;
    let cancelled = false;
    setThumb(null);
    setLoading(true);
    const video = Object.assign(document.createElement("video"), {
      crossOrigin: "anonymous",
      muted: true,
      playsInline: true,
      preload: "metadata",
      src: url,
    });
    const capture = () => {
      const c = document.createElement("canvas");
      c.width = video.videoWidth || 320;
      c.height = video.videoHeight || 180;
      c.getContext("2d").drawImage(video, 0, 0);
      if (!cancelled) {
        setThumb(c.toDataURL("image/jpeg", 0.75));
        setLoading(false);
      }
    };
    ["loadeddata", "seeked", "canplay"].forEach((e) =>
      video.addEventListener(e, capture, { once: true }),
    );
    video.addEventListener(
      "error",
      () => {
        if (!cancelled) setLoading(false);
      },
      { once: true },
    );
    video.currentTime = 1;
    return () => {
      cancelled = true;
      video.src = "";
    };
  }, [url]);

  return (
    <div className="relative w-full h-full bg-slate-800 overflow-hidden">
      {loading && (
        <div className="absolute inset-0 animate-pulse bg-linear-to-r from-slate-700 via-slate-600 to-slate-700" />
      )}
      {thumb && (
        <img
          src={thumb}
          alt=""
          className={`w-full h-full object-cover transition-opacity duration-200 ${loading ? "opacity-0" : "opacity-100"}`}
        />
      )}
      {!loading && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className={`rounded-full flex items-center justify-center shadow-lg ${isActive ? "w-8 h-8 bg-white/90" : "w-7 h-7 bg-black/50 backdrop-blur-sm"}`}
          >
            <div
              className={`w-0 h-0 ml-0.5 border-y-transparent ${isActive ? "border-l-[9px] border-y-[5px] border-l-[#1e3a5f]" : "border-l-8 border-y-4 border-l-white"}`}
            />
          </div>
        </div>
      )}
    </div>
  );
});

/* ─────────────────────────────────────────────────────────────
   GALLERY CARD
───────────────────────────────────────────────────────────── */
const GalleryCard = memo(
  ({ item, activeTab, isSelected, isActive, onSelect, onOpen }) => {
    const isVideo = activeTab === "videos";
    return (
      <div className="relative group">
        <button
          onClick={() => onOpen(item)}
          className={`block w-full rounded-xl overflow-hidden bg-slate-100 transition-all duration-150 focus:outline-none
          ${
            isActive
              ? "ring-[1.5px] ring-[#1e3a5f] ring-offset-1"
              : isSelected
                ? "ring-[1px] ring-[#1e3a5f]/40 ring-offset-1"
                : "ring-0 hover:ring-[1px] hover:ring-slate-300"
          }`}
          style={{ aspectRatio: "1 / 1" }}
        >
          {isVideo ? (
            <VideoThumbnail url={item.url} isActive={isActive} />
          ) : (
            <img
              src={item.url}
              alt={item.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.04]"
            />
          )}
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onSelect(item.url);
          }}
          className="absolute top-1.5 right-1.5 z-10 active:scale-90 transition-transform"
          aria-label="Select"
        >
          <div
            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-150
          ${isSelected ? "bg-[#1e3a5f] border-[#1e3a5f] shadow" : "bg-black/30 border-white/80 opacity-0 group-hover:opacity-100"}`}
          >
            {isSelected && <CheckCircle2 size={11} className="text-white" />}
          </div>
        </button>
      </div>
    );
  },
);

/* ─────────────────────────────────────────────────────────────
   DOC LIST ITEM
───────────────────────────────────────────────────────────── */
const DocListItem = memo(({ item, isActive, isSelected, onOpen, onSelect }) => (
  <div
    className={`relative group flex items-center border-l-2 transition-colors
    ${isActive ? "bg-blue-50 border-l-[#1e3a5f]" : "border-l-transparent hover:bg-gray-50"}`}
  >
    <button
      onClick={() => onOpen(item)}
      className="flex-1 text-left px-3 py-2.5 flex items-center gap-2.5 min-w-0"
    >
      <div
        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${isActive ? "bg-[#1e3a5f]" : "bg-gray-100"}`}
      >
        <FileText
          size={13}
          className={isActive ? "text-white" : "text-gray-400"}
        />
      </div>
      <p
        className={`text-[11px] font-semibold leading-snug truncate flex-1 min-w-0 ${isActive ? "text-[#1e3a5f]" : "text-gray-700"}`}
      >
        {item.name}
      </p>
      {isActive && !isSelected && (
        <ChevronRight size={12} className="text-[#1e3a5f] shrink-0" />
      )}
    </button>
    <button
      onClick={(e) => {
        e.stopPropagation();
        onSelect(item.url);
      }}
      className="pr-3 shrink-0 active:scale-90 transition-transform"
      aria-label="Select"
    >
      <div
        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-150
        ${isSelected ? "bg-[#1e3a5f] border-[#1e3a5f] shadow" : "bg-gray-100 border-gray-300 opacity-0 group-hover:opacity-100"}`}
      >
        {isSelected && <CheckCircle2 size={11} className="text-white" />}
      </div>
    </button>
  </div>
));

/* ─────────────────────────────────────────────────────────────
   PDF VIEWER
───────────────────────────────────────────────────────────── */
const PdfViewer = memo(({ url }) => {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    setLoaded(false);
  }, [url]);

  const isPdf = url?.toLowerCase().split("?")[0].endsWith(".pdf");
  if (!isPdf) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-50">
        <img
          src={url}
          alt=""
          referrerPolicy="no-referrer"
          className="max-w-full max-h-full object-contain rounded-xl"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden bg-white">
      {!loaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gray-50 z-10">
          <div className="relative w-14 h-16">
            <div className="absolute inset-0 bg-gray-200 rounded-lg translate-x-1 translate-y-1" />
            <div className="absolute inset-0 bg-gray-100 rounded-lg translate-x-0.5 translate-y-0.5" />
            <div className="absolute inset-0 bg-white rounded-lg border border-gray-200 flex items-center justify-center shadow-sm">
              <FileText size={22} className="text-red-400" />
            </div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-28 h-2 bg-gray-200 rounded-full animate-pulse" />
            <div className="w-20 h-1.5 bg-gray-100 rounded-full animate-pulse" />
          </div>
          <p className="text-[11px] text-gray-400 font-medium">
            Loading document…
          </p>
        </div>
      )}
      <iframe
        key={url}
        src={url}
        title="Document Viewer"
        className={`w-full h-full border-none transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
        onLoad={() => setLoaded(true)}
        loading="eager"
      />
    </div>
  );
});

/* ─────────────────────────────────────────────────────────────
   TAB BAR (with arrow scroll)
───────────────────────────────────────────────────────────── */
const TabBar = ({ activeTab, getCount, handleTabChange }) => {
  const tabRef = useRef(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = tabRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 4);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const t = setTimeout(checkScroll, 80);
    const el = tabRef.current;
    el?.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      clearTimeout(t);
      el?.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const scroll = (dir) =>
    tabRef.current?.scrollBy({ left: dir * 90, behavior: "smooth" });

  return (
    <div className="flex items-stretch shrink-0 border-b border-gray-100">
      <button
        onClick={() => canLeft && scroll(-1)}
        aria-label="Scroll left"
        className={`shrink-0 flex items-center justify-center w-6 border-r border-gray-100 transition-all duration-150
          ${canLeft ? "text-slate-500 hover:bg-blue-50 hover:text-[#1e3a5f] cursor-pointer" : "text-gray-200 cursor-default"}`}
      >
        <ChevronLeft size={13} strokeWidth={canLeft ? 2.5 : 1.5} />
      </button>
      <div
        ref={tabRef}
        onScroll={checkScroll}
        className="flex gap-1 px-1.5 pt-1.5 pb-1 overflow-x-auto scrollbar-hide flex-1"
      >
        {TABS.map(({ id, label, Icon }) => {
          const count = getCount(id);
          const isAct = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => handleTabChange(id)}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-semibold whitespace-nowrap shrink-0 transition-all duration-150
                ${isAct ? "bg-[#1a2248] text-white shadow-sm" : "text-gray-500 hover:bg-gray-100 hover:text-gray-700"}`}
            >
              <Icon size={10} />
              {label}
              {count > 0 && (
                <span
                  className={`text-[8px] px-1 py-0.5 rounded-full font-bold min-w-3.5 text-center
                  ${isAct ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"}`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <button
        onClick={() => canRight && scroll(1)}
        aria-label="Scroll right"
        className={`shrink-0 flex items-center justify-center w-6 border-l border-gray-100 transition-all duration-150
          ${canRight ? "text-slate-500 hover:bg-blue-50 hover:text-[#1e3a5f] cursor-pointer" : "text-gray-200 cursor-default"}`}
      >
        <ChevronRight size={13} strokeWidth={canRight ? 2.5 : 1.5} />
      </button>
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   SECTION HEADER — orange label + contextual action buttons
   State machine:
     none selected  → just label + file count
     1+ selected    → Deselect All  |  Share (N)  |  Save (N)
───────────────────────────────────────────────────────────── */
const SectionHeader = ({
  tabLabel,
  fileCount,
  selectedCount,
  allUrls,
  onSelectAll,
  onDeselectAll,
  onShareSelected,
  onDownloadSelected,
  isBusy,
}) => {
  const allSelected = selectedCount === fileCount && fileCount > 0;

  return (
    <div className="flex items-center gap-1.5 px-2.5 py-1.5 border-b border-gray-100 bg-gray-50/80 shrink-0 min-w-0">
      {/* Select-all / deselect-all toggle checkbox */}
      {fileCount > 0 && (
        <button
          onClick={allSelected ? onDeselectAll : onSelectAll}
          className="shrink-0 p-0.5 rounded transition-colors hover:bg-gray-200/60"
          title={allSelected ? "Deselect all" : "Select all"}
        >
          {allSelected ? (
            <CheckSquare size={13} className="text-[#1e3a5f]" />
          ) : (
            <Square size={13} className="text-gray-400" />
          )}
        </button>
      )}

      {/* Label */}
      <div className="flex items-center gap-1 min-w-0 flex-1">
        <span className="text-[9px] font-bold text-orange-500 uppercase tracking-wider truncate">
          {tabLabel}
        </span>
        {selectedCount === 0 && (
          <span className="text-[9px] text-gray-400 shrink-0">
            {fileCount} files
          </span>
        )}
      </div>

      {/* Action buttons — only when 1+ selected */}
      {selectedCount > 0 && (
        <div className="flex items-center gap-1 shrink-0">
          {/* Selected count pill */}
          <span className="text-[9px] font-bold text-[#1e3a5f] bg-blue-50 border border-blue-100 rounded-full px-1.5 py-0.5 leading-none">
            {selectedCount}✓
          </span>

          {/* Deselect all */}
          {/* <button
            onClick={onDeselectAll}
            className="text-[9px] font-semibold text-slate-400 hover:text-slate-600 px-1.5 py-0.5 rounded hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            Clear
          </button> */}

          {/* Divider */}
          {/* <div className="w-px h-3 bg-gray-200" /> */}

          {/* Share selected */}
          {/* <button
            onClick={onShareSelected}
            disabled={isBusy}
            className="flex items-center gap-0.5 text-[9px] font-semibold text-slate-600
              hover:text-[#1e3a5f] px-1.5 py-0.5 rounded hover:bg-blue-50 border border-transparent
              hover:border-blue-100 transition-all disabled:opacity-40 whitespace-nowrap"
          >
            <Share2 size={9} />
            Share
          </button> */}

          {/* Download selected */}
          {/* <button
            onClick={onDownloadSelected}
            disabled={isBusy}
            className="flex items-center gap-0.5 text-[9px] font-bold text-white rounded px-1.5 py-0.5
              disabled:opacity-40 transition-all whitespace-nowrap"
            style={{ background: "linear-gradient(135deg,#1e3a5f 0%,#3b7dd8 100%)" }}
          >
            <Download size={9} />
            Save
          </button> */}
        </div>
      )}
    </div>
  );
};

/* ─────────────────────────────────────────────────────────────
   MAIN MODAL
───────────────────────────────────────────────────────────── */
const CollateralModal = ({ item, assets, isLoading, onClose }) => {
  const [activeTab, setActiveTab] = useState("creatives");
  const [selectedUrls, setSelectedUrls] = useState(new Set());
  const [activeAsset, setActiveAsset] = useState(null);
  const [rotation, setRotation] = useState(0);
  const [scale, setScale] = useState(1);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSharing, setIsSharing] = useState(false);

  const activeData = extractTabData(assets, activeTab);
  const totalCount = extractTotal(assets);
  const getCount = (id) => extractTabData(assets, id).length;
  const selectedCount = selectedUrls.size;
  const isDoc = activeTab === "emailer" || activeTab === "captions";
  const isVideoTab = activeTab === "videos";
  const busy = isDownloading || isSharing;

  /* Auto-select first item on tab / asset change */
  useEffect(() => {
    const data = extractTabData(assets, activeTab);
    setActiveAsset(data.length > 0 ? data[0] : null);
    setSelectedUrls(new Set());
    setRotation(0);
    setScale(1);
  }, [activeTab, assets]);

  useEffect(() => {
    setRotation(0);
    setScale(1);
  }, [activeAsset?.url]);

  /* Debug */
  useEffect(() => {
    if (!isLoading && assets) {
      console.group("🔍 CollateralModal");
      TABS.forEach(({ id }) => console.log(id, extractTabData(assets, id)));
      console.groupEnd();
    }
  }, [assets, isLoading]);

  const toggleSelect = useCallback((url) => {
    setSelectedUrls((prev) => {
      const n = new Set(prev);
      n.has(url) ? n.delete(url) : n.add(url);
      return n;
    });
  }, []);

  const selectAll = useCallback(
    () => setSelectedUrls(new Set(activeData.map((a) => a.url))),
    [activeData],
  );
  const deselectAll = useCallback(() => setSelectedUrls(new Set()), []);

  const handleTabChange = (tabId) => {
    if (tabId !== activeTab) setActiveTab(tabId);
  };
  const handleOpen = useCallback((a) => setActiveAsset(a), []);

  /* ── Helpers ── */
  async function shareUrls(urls, title) {
    const text = urls.join("\n");
    if (navigator.share) {
      try {
        await navigator.share({ title, text });
      } catch (_) {}
    } else {
      await navigator.clipboard.writeText(text);
      alert("Links copied to clipboard!");
    }
  }

  async function downloadItems(items) {
    for (const t of items) {
      await downloadFile(t.url, t.name);
      await new Promise((r) => setTimeout(r, 250));
    }
  }

  /* ── Toolbar: single active asset ── */
  const handleShareOne = async () => {
    if (!activeAsset) return;
    setIsSharing(true);
    try {
      await shareUrls([activeAsset.url], activeAsset.name);
    } finally {
      setIsSharing(false);
    }
  };

  const handleDownloadOne = async () => {
    if (!activeAsset) return;
    setIsDownloading(true);
    try {
      await downloadFile(activeAsset.url, activeAsset.name);
    } finally {
      setIsDownloading(false);
    }
  };

  /* ── Section header: selected items ── */
  const handleShareSelected = async () => {
    const targets = activeData.filter((a) => selectedUrls.has(a.url));
    if (!targets.length) return;
    setIsSharing(true);
    try {
      await shareUrls(
        targets.map((t) => t.url),
        item?.name ?? "Assets",
      );
    } finally {
      setIsSharing(false);
    }
  };

  const handleDownloadSelected = async () => {
    const targets = activeData.filter((a) => selectedUrls.has(a.url));
    if (!targets.length) return;
    setIsDownloading(true);
    try {
      await downloadItems(targets);
    } finally {
      setIsDownloading(false);
    }
  };

  /* ── Footer: multi-select (2+) share/download ── */
  const footerTargets = () =>
    selectedCount > 0
      ? activeData.filter((a) => selectedUrls.has(a.url))
      : activeData;

  const handleShareMulti = async () => {
    const targets = footerTargets();
    if (!targets.length) return;
    setIsSharing(true);
    try {
      await shareUrls(
        targets.map((t) => t.url),
        item?.name ?? "Assets",
      );
    } finally {
      setIsSharing(false);
    }
  };

  const handleDownloadMulti = async () => {
    const targets = footerTargets();
    if (!targets.length) return;
    setIsDownloading(true);
    try {
      await downloadItems(targets);
    } finally {
      setIsDownloading(false);
    }
  };

  const isMultiMode = selectedCount > 0;
  return (
    <div
      className="fixed inset-0 z-999 flex items-end sm:items-center justify-center sm:p-4 bg-black/60"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white w-full flex flex-col overflow-hidden rounded-t-3xl h-[92dvh] sm:rounded-2xl sm:h-[86vh] sm:max-w-5xl sm:shadow-2xl">
        {/* ── HEADER ── */}
        <div
          className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 shrink-0 rounded-t-3xl sm:rounded-t-2xl"
          style={{
            background:
              "linear-gradient(135deg,#1e3a5f 0%,#2d5a8e 55%,#3b7dd8 100%)",
          }}
        >
          <div className="flex items-center gap-3">
            <div className="p-1.5 bg-white/10 rounded-xl">
              <FileText size={16} className="text-white" />
            </div>
            <div>
              <h2 className="text-white font-bold text-sm sm:text-base leading-tight">
                {item?.name ?? "Project Collateral"}
              </h2>
              <p className="text-blue-200 text-xs mt-0.5">
                {isLoading
                  ? "Loading assets…"
                  : `${totalCount} asset${totalCount !== 1 ? "s" : ""} available`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white/20 rounded-lg transition"
          >
            <X size={18} className="text-white" />
          </button>
        </div>

        {/* ── BODY ── */}
        <div className="flex flex-1 min-h-0 py-2.5 px-2 gap-2">
          {/* ══ LEFT PANEL ══ */}
          <div className="w-47.5 sm:w-68 shrink-0 flex flex-col overflow-hidden rounded-xl border border-gray-100 shadow-sm bg-white">
            {/* Scrollable tab bar */}
            <TabBar
              activeTab={activeTab}
              getCount={getCount}
              handleTabChange={handleTabChange}
            />

            {/* Section header with select-all / action buttons */}
            <SectionHeader
              tabLabel={TABS.find((t) => t.id === activeTab)?.label ?? ""}
              fileCount={activeData.length}
              selectedCount={selectedCount}
              allUrls={activeData.map((a) => a.url)}
              onSelectAll={selectAll}
              onDeselectAll={deselectAll}
              onShareSelected={handleShareSelected}
              onDownloadSelected={handleDownloadSelected}
              isBusy={busy}
            />

            {/* Content list */}
            <div className="flex-1 overflow-y-auto scrollbar-hide">
              {isLoading ? (
                <div className="flex items-center justify-center h-32">
                  <div className="w-6 h-6 border-2 border-[#1a2248] border-t-transparent rounded-full animate-spin" />
                </div>
              ) : activeData.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-32 gap-2">
                  <SearchX size={24} className="text-gray-200" />
                  <p className="text-[10px] text-gray-400 text-center">
                    No files here
                  </p>
                </div>
              ) : isDoc ? (
                <div className="flex flex-col py-1">
                  {activeData.map((a, idx) => (
                    <DocListItem
                      key={`${a.url}-${idx}`}
                      item={a}
                      isActive={activeAsset?.url === a.url}
                      isSelected={selectedUrls.has(a.url)}
                      onOpen={handleOpen}
                      onSelect={toggleSelect}
                    />
                  ))}
                </div>
              ) : (
                <div className="p-2.5 grid grid-cols-2 gap-2.5">
                  {activeData.map((a, idx) => (
                    <GalleryCard
                      key={`${a.url}-${idx}`}
                      item={a}
                      activeTab={activeTab}
                      isSelected={selectedUrls.has(a.url)}
                      isActive={activeAsset?.url === a.url}
                      onSelect={toggleSelect}
                      onOpen={handleOpen}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* ══ RIGHT PANEL ══ */}
          <div className="flex-1 flex flex-col min-w-0 rounded-xl border border-gray-100 shadow-sm bg-white overflow-hidden">
            {/* Toolbar — rotate/zoom + filename + share/save single */}
            <div className="flex items-center gap-1 px-3 py-2 border-b border-gray-100 bg-white shrink-0">
              {!isDoc && (
                <>
                  <button
                    onClick={() => setRotation((r) => (r - 90 + 360) % 360)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition-colors"
                    title="Rotate left"
                  >
                    <RotateCcw size={13} />
                  </button>
                  <button
                    onClick={() => setRotation((r) => (r + 90) % 360)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition-colors"
                    title="Rotate right"
                  >
                    <RotateCw size={13} />
                  </button>
                  <div className="w-px h-3.5 bg-slate-200 mx-0.5" />
                  <button
                    onClick={() => setScale((s) => Math.min(s + 0.25, 3))}
                    className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition-colors"
                    title="Zoom in"
                  >
                    <ZoomIn size={13} />
                  </button>
                  <button
                    onClick={() => setScale((s) => Math.max(s - 0.25, 0.5))}
                    className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition-colors"
                    title="Zoom out"
                  >
                    <ZoomOut size={13} />
                  </button>
                  <span className="text-[10px] text-slate-400 font-medium w-8 text-center">
                    {Math.round(scale * 100)}%
                  </span>
                  <button
                    onClick={() => {
                      setScale(1);
                      setRotation(0);
                    }}
                    className="text-[10px] text-slate-400 hover:text-slate-600 px-1.5 py-0.5 rounded hover:bg-slate-100 transition-colors"
                  >
                    Reset
                  </button>
                  <div className="w-px h-3.5 bg-slate-200 mx-0.5" />
                </>
              )}

              {/* Filename */}
              {activeAsset ? (
                <p className="text-[11px] text-slate-500 font-medium truncate flex-1 min-w-0 mx-1">
                  {activeAsset.name}
                </p>
              ) : (
                <div className="flex-1" />
              )}

              {/* Open in browser (docs only) */}
              {isDoc && activeAsset && (
                <button
                  onClick={() => window.open(activeAsset.url, "_blank")}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border border-gray-200 bg-white text-gray-700 hover:border-[#1e3a5f] hover:text-[#1e3a5f] transition-all shrink-0"
                >
                  <ExternalLink size={11} />
                  <span className="hidden sm:inline">Open</span>
                </button>
              )}

              {/* Share single */}
              {/* <button onClick={handleShareOne} disabled={!activeAsset || busy}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border border-gray-200 bg-white text-gray-700 hover:border-[#1e3a5f] hover:text-[#1e3a5f] disabled:opacity-40 transition-all shrink-0">
                {isSharing
                  ? <div className="w-2.5 h-2.5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                  : <Share2 size={11} />}
                <span className="hidden sm:inline">Share</span>
              </button> */}
              <button
                onClick={handleShareOne}
                disabled={!activeAsset || busy || isMultiMode}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border 
    ${
      isMultiMode
        ? "border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed"
        : "border-gray-200 bg-white text-gray-700 hover:border-[#1e3a5f] hover:text-[#1e3a5f]"
    }
    disabled:opacity-40 transition-all shrink-0`}
              >
                {isSharing ? (
                  <div className="w-2.5 h-2.5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Share2 size={11} />
                )}
                <span className="hidden sm:inline">Share</span>
              </button>

              {/* Download single */}
              {/* <button onClick={handleDownloadOne} disabled={!activeAsset || busy}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-white disabled:opacity-40 transition-all shrink-0"
                style={{ background: "linear-gradient(135deg,#1e3a5f 0%,#3b7dd8 100%)" }}>
                {isDownloading
                  ? <div className="w-2.5 h-2.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  : <Download size={11} />}
                <span className="hidden sm:inline">Save</span>
              </button> */}
              <button
                onClick={handleDownloadOne}
                disabled={!activeAsset || busy || isMultiMode}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-white 
    ${isMultiMode ? "opacity-40 cursor-not-allowed" : ""}
    disabled:opacity-40 transition-all shrink-0`}
                style={{
                  background: "linear-gradient(135deg,#1e3a5f 0%,#3b7dd8 100%)",
                }}
              >
                {isDownloading ? (
                  <div className="w-2.5 h-2.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Download size={11} />
                )}
                <span className="hidden sm:inline">Save</span>
              </button>
            </div>

            {/* ── VIEWER AREA ── */}
            {!activeAsset ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-3 bg-slate-50">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center">
                  <ImageIcon size={20} className="text-slate-300" />
                </div>
                <p className="text-xs text-slate-400 font-medium">
                  Select an item to preview
                </p>
              </div>
            ) : isDoc ? (
              <div className="flex-1 min-h-0 p-2.5 bg-gray-50">
                <PdfViewer url={activeAsset.url} />
              </div>
            ) : isVideoTab ? (
              <div className="flex-1 min-h-0 overflow-hidden bg-[#0f172a] flex items-center justify-center">
                <div
                  className="transition-transform duration-200 w-full h-full flex items-center justify-center p-3"
                  style={{
                    transform: `rotate(${rotation}deg) scale(${scale})`,
                  }}
                >
                  <video
                    key={activeAsset.url}
                    src={activeAsset.url}
                    controls
                    autoPlay
                    muted
                    className="w-full h-full object-contain rounded-lg"
                  />
                </div>
              </div>
            ) : (
              <div className="flex-1 min-h-0 overflow-hidden bg-[#f8f9fb] flex items-center justify-center p-4">
                <div
                  className="transition-transform duration-200 flex items-center justify-center"
                  style={{
                    transform: `rotate(${rotation}deg) scale(${scale})`,
                    maxWidth: rotation % 180 !== 0 ? "70%" : "100%",
                    maxHeight: rotation % 180 !== 0 ? "70%" : "100%",
                  }}
                >
                  <img
                    src={activeAsset.url}
                    alt={activeAsset.name}
                    referrerPolicy="no-referrer"
                    className="block object-contain rounded-xl shadow-md"
                    style={{ maxWidth: "100%", maxHeight: "56vh" }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── FOOTER — appears when 2+ selected, left-aligned ── */}
        {selectedCount >= 1 && (
          <div className="shrink-0 bg-white border-t border-gray-100 px-3 py-2 flex items-center gap-2">
            {/* Left info */}
            <span className="text-[11px] font-semibold text-[#1e3a5f] flex-1">
              {selectedCount} items selected
            </span>
            <button
              onClick={deselectAll}
              className="text-[11px] text-slate-400 hover:text-slate-600 transition-colors mr-1 font-medium"
            >
              Clear all
            </button>

            {/* Save multi */}
            <button
              onClick={handleDownloadMulti}
              disabled={busy}
              className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-xs font-semibold text-gray-800 hover:bg-gray-50 disabled:opacity-40 transition-colors"
            >
              {isDownloading ? (
                <div className="w-3 h-3 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Download size={11} />
                  Save ({selectedCount})
                </>
              )}
            </button>

            {/* Share multi */}
            <button
              onClick={handleShareMulti}
              disabled={busy}
              className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-40 transition-colors"
              style={{
                background: "linear-gradient(135deg,#1e3a5f 0%,#3b7dd8 100%)",
              }}
            >
              {isSharing ? (
                <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Share2 size={11} />
                  Share ({selectedCount})
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CollateralModal;

// import {
//   X,
//   FileText,
//   Video,
//   Mail,
//   MessageSquare,
//   Download,
//   Share2,
//   RotateCw,
//   CheckCircle2,
//   SearchX,
// } from "lucide-react";
// import { useState, useCallback, useEffect, memo } from "react";

// // ─────────────────────────────────────────────
// // CONSTANTS
// // ─────────────────────────────────────────────
// const TABS = [
//   { id: "creatives", label: "Creatives", Icon: FileText },
//   { id: "videos",    label: "Videos",    Icon: Video },
//   { id: "emailer",   label: "Emailer",   Icon: Mail },
//   { id: "captions",  label: "Captions",  Icon: MessageSquare },
// ];

// // ─────────────────────────────────────────────
// // VIDEO THUMBNAIL
// // ─────────────────────────────────────────────
// const VideoThumbnail = memo(({ uri }) => {
//   const [thumb, setThumb] = useState(null);

//   useEffect(() => {
//     let cancelled = false;
//     const video = document.createElement("video");
//     video.crossOrigin = "anonymous";
//     video.src = uri;
//     video.currentTime = 1;
//     video.onloadeddata = () => {
//       const canvas = document.createElement("canvas");
//       canvas.width = video.videoWidth || 320;
//       canvas.height = video.videoHeight || 180;
//       canvas.getContext("2d").drawImage(video, 0, 0);
//       if (!cancelled) setThumb(canvas.toDataURL("image/jpeg", 0.7));
//     };
//     return () => { cancelled = true; };
//   }, [uri]);

//   return (
//     <div className="relative w-full h-full">
//       {thumb ? (
//         <img src={thumb} alt="video thumbnail" className="w-full h-full object-cover" />
//       ) : (
//         <div className="w-full h-full bg-slate-800 flex items-center justify-center">
//           <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
//         </div>
//       )}
//       <div className="absolute top-2 left-2 bg-black/50 rounded-lg p-1">
//         <Video size={14} className="text-white" />
//       </div>
//     </div>
//   );
// });

// // ─────────────────────────────────────────────
// // ASSET CARD
// // ─────────────────────────────────────────────
// const AssetCard = memo(({ item, activeTab, isSelected, onSelect, onOpen }) => {
//   const isVideo = activeTab === "videos";
//   const isDoc   = activeTab === "emailer" || activeTab === "captions";

//   return (
//     <div className="relative">
//       {/* Clickable card */}
//       <button
//         onClick={onOpen}
//         className={`block w-full rounded-2xl overflow-hidden bg-slate-100 transition-all duration-150 focus:outline-none
//           ${isSelected ? "ring-[3px] ring-[#1a2248]" : "ring-0"}`}
//         style={{ aspectRatio: "1 / 1" }}
//       >
//         {isVideo ? (
//           <VideoThumbnail uri={item} />
//         ) : isDoc ? (
//           <div className="w-full h-full bg-slate-100 flex flex-col items-center justify-center gap-2">
//             <FileText size={36} className="text-red-400" />
//             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
//               PDF
//             </span>
//           </div>
//         ) : (
//           <img
//             src={item}
//             alt=""
//             referrerPolicy="no-referrer"
//             className="w-full h-full object-cover"
//           />
//         )}
//       </button>

//       {/* Checkbox overlay */}
//       <button
//         onClick={(e) => { e.stopPropagation(); onSelect(item); }}
//         className="absolute top-2 right-2 z-10"
//         aria-label="Select asset"
//       >
//         <div
//           className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
//             ${isSelected
//               ? "bg-[#1a2248] border-[#1a2248]"
//               : "bg-black/40 border-white"
//             }`}
//         >
//           {isSelected && <CheckCircle2 size={14} className="text-white" />}
//         </div>
//       </button>
//     </div>
//   );
// });

// // ─────────────────────────────────────────────
// // FULL VIEWER
// // ─────────────────────────────────────────────
// const AssetViewer = ({ asset, activeTab, onClose }) => {
//   const [rotation, setRotation] = useState(0);

//   return (
//     <div className="fixed inset-0 z-[70] bg-black/95 flex flex-col">
//       {/* Controls */}
//       <div className="flex items-center justify-between px-5 py-4 shrink-0">
//         <button
//           onClick={() => setRotation((r) => (r + 90) % 360)}
//           className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
//           aria-label="Rotate"
//         >
//           <RotateCw size={22} className="text-white" />
//         </button>
//         <button
//           onClick={onClose}
//           className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
//           aria-label="Close viewer"
//         >
//           <X size={22} className="text-white" />
//         </button>
//       </div>

//       {/* Content */}
//       <div className="flex-1 flex items-center justify-center min-h-0 p-4">
//         <div
//           style={{ transform: `rotate(${rotation}deg)` }}
//           className="transition-transform duration-300 max-w-full max-h-full flex items-center justify-center"
//         >
//           {activeTab === "videos" ? (
//             <video
//               src={asset}
//               controls
//               autoPlay
//               className="max-w-[90vw] max-h-[80vh] rounded-xl"
//             />
//           ) : (
//             <img
//               src={asset}
//               alt=""
//               referrerPolicy="no-referrer"
//               className="max-w-[90vw] max-h-[80vh] object-contain rounded-xl"
//             />
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// // ─────────────────────────────────────────────
// // MAIN MODAL
// // ✅ Props: item, assets, isLoading, onClose
// // ✅ assets = { data: { creatives, videos, emailer, captions }, count: { total, ... } }
// //    — ye data MarketingCard ke useProjectAssets se aata hai
// //    — CollateralModal khud koi API call nahi karta
// // ─────────────────────────────────────────────
// const CollateralModal = ({ item, assets, isLoading, onClose }) => {
//   const [activeTab,    setActiveTab]    = useState("creatives");
//   const [selectedItems, setSelectedItems] = useState([]);
//   const [viewerAsset,  setViewerAsset]  = useState(null);
//   const [isDownloading, setIsDownloading] = useState(false);
//   const [isSharing,    setIsSharing]    = useState(false);

//   // ✅ Data directly from props — no internal fetch
//   const activeData = assets?.data?.[activeTab] || [];
//   const totalCount = assets?.count?.total || 0;

//   const toggleSelection = useCallback((url) => {
//     setSelectedItems((prev) =>
//       prev.includes(url) ? prev.filter((i) => i !== url) : [...prev, url]
//     );
//   }, []);

//   const handleTabChange = (tabId) => {
//     setActiveTab(tabId);
//     setSelectedItems([]); // clear selection on tab switch
//   };

//   const handleDownload = async () => {
//     const targets = selectedItems.length > 0 ? selectedItems : activeData;
//     if (!targets.length) return;
//     setIsDownloading(true);
//     try {
//       for (const url of targets) {
//         await new Promise((resolve) => {
//           const link = document.createElement("a");
//           link.href = url;
//           link.download = url.split("/").pop() || "asset";
//           link.target = "_blank";
//           document.body.appendChild(link);
//           link.click();
//           document.body.removeChild(link);
//           setTimeout(resolve, 400);
//         });
//       }
//     } finally {
//       setIsDownloading(false);
//     }
//   };

//   const handleShare = async () => {
//     const targets = selectedItems.length > 0 ? selectedItems : activeData;
//     if (!targets.length) return;
//     setIsSharing(true);
//     try {
//       if (navigator.share) {
//         await navigator.share({
//           title: `${item?.name} – ${activeTab}`,
//           text: targets.join("\n"),
//         });
//       } else {
//         await navigator.clipboard.writeText(targets.join("\n"));
//         alert("Links copied to clipboard!");
//       }
//     } catch (_) {}
//     finally {
//       setIsSharing(false);
//     }
//   };

//   const handleOpenViewer = (url) => {
//     const isDoc = activeTab === "emailer" || activeTab === "captions";
//     if (isDoc) {
//       window.open(url, "_blank");
//     } else {
//       setViewerAsset(url);
//     }
//   };

//   return (
//     <>
//       {/* ── Backdrop ── */}
//       <div
//         className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/60"
//         onClick={(e) => e.target === e.currentTarget && onClose()}
//       >
//         {/*
//           ✅ HEIGHT FIX:
//           Mobile  → bottom sheet: rounded-t-3xl, h = 92dvh (fills screen nicely)
//           Desktop → centered card: max-h-[88vh], max-w-4xl
//           flex flex-col so header/tabs are fixed and only grid scrolls
//         */}
//         <div
//           className="
//             bg-white w-full flex flex-col overflow-hidden
//             rounded-t-3xl h-[92dvh]
//             sm:rounded-2xl sm:h-auto sm:max-h-[88vh] sm:max-w-4xl sm:shadow-2xl
//           "
//         >
//           {/* ── Header (ModuleModal style gradient) ── */}
//           <div
//             className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 shrink-0 rounded-t-3xl sm:rounded-t-2xl"
//             style={{
//               background:
//                 "linear-gradient(135deg, #1e3a5f 0%, #2d5a8e 60%, #3b7dd8 100%)",
//             }}
//           >
//             <div className="flex items-center gap-3">
//               <div className="p-1.5 sm:p-2 bg-white/10 rounded-xl">
//                 <FileText size={16} className="text-white" />
//               </div>
//               <div>
//                 <h2 className="text-white font-bold text-sm sm:text-base tracking-wide">
//                   {item?.name}
//                 </h2>
//                 <p className="text-blue-200 text-xs mt-0.5">
//                   {isLoading
//                     ? "Loading assets…"
//                     : `${totalCount} asset${totalCount !== 1 ? "s" : ""} available`}
//                 </p>
//               </div>
//             </div>
//             <button
//               onClick={onClose}
//               className="p-1.5 hover:bg-white/20 rounded-lg transition"
//             >
//               <X size={18} className="text-white" />
//             </button>
//           </div>

//           {/* ── Tab Bar ── */}
//           <div className="flex items-center gap-2 px-4 pt-3 pb-2 border-b border-gray-100 shrink-0 overflow-x-auto scrollbar-hide">
//             {TABS.map(({ id, label, Icon }) => {
//               const count    = assets?.data?.[id]?.length ?? 0;
//               const isActive = activeTab === id;
//               return (
//                 <button
//                   key={id}
//                   onClick={() => handleTabChange(id)}
//                   className={`flex items-center gap-1.5 px-3 py-1.5 rounded-2xl text-xs font-semibold
//                     whitespace-nowrap transition-all shrink-0
//                     ${isActive
//                       ? "bg-[#1a2248] text-white"
//                       : "bg-transparent text-gray-500 hover:bg-gray-100"
//                     }`}
//                 >
//                   <Icon size={13} />
//                   {label}
//                   {count > 0 && (
//                     <span
//                       className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold
//                         ${isActive
//                           ? "bg-white/20 text-white"
//                           : "bg-gray-100 text-gray-500"}`}
//                     >
//                       {count}
//                     </span>
//                   )}
//                 </button>
//               );
//             })}
//           </div>

//           {/* ── Grid (scrollable) ── */}
//           <div className="flex-1 overflow-y-auto px-4 pt-3 pb-4 min-h-0">
//             {isLoading ? (
//               <div className="flex items-center justify-center h-48">
//                 <div className="w-8 h-8 border-2 border-[#1a2248] border-t-transparent rounded-full animate-spin" />
//               </div>
//             ) : activeData.length === 0 ? (
//               <div className="flex flex-col items-center justify-center h-48 gap-3">
//                 <SearchX size={44} className="text-gray-300" />
//                 <p className="text-sm text-gray-400">No files in this section</p>
//               </div>
//             ) : (
//               <div className="grid grid-cols-2 gap-3">
//                 {activeData.map((url, idx) => (
//                   <AssetCard
//                     key={`${url}-${idx}`}
//                     item={url}
//                     activeTab={activeTab}
//                     isSelected={selectedItems.includes(url)}
//                     onSelect={toggleSelection}
//                     onOpen={() => handleOpenViewer(url)}
//                   />
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* ── Footer buttons (shrink-0 so always visible) ── */}
//           <div className="shrink-0 bg-white border-t border-gray-100 px-4 py-3 flex gap-3">
//             <button
//               onClick={handleDownload}
//               disabled={isDownloading || isSharing || activeData.length === 0}
//               className="flex-[1.2] flex items-center justify-center gap-2 bg-white border border-gray-200
//                 rounded-xl py-3 text-sm font-semibold text-gray-800
//                 hover:bg-gray-50 disabled:opacity-50 transition-colors"
//             >
//               {isDownloading ? (
//                 <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
//               ) : (
//                 <>
//                   <Download size={15} />
//                   {selectedItems.length > 0
//                     ? `Save (${selectedItems.length})`
//                     : "Save All"}
//                 </>
//               )}
//             </button>

//             <button
//               onClick={handleShare}
//               disabled={isDownloading || isSharing || activeData.length === 0}
//               className="flex-[0.8] flex items-center justify-center gap-2 rounded-xl py-3
//                 text-sm font-semibold text-white disabled:opacity-50 transition-colors"
//               style={{
//                 background: "linear-gradient(135deg, #1e3a5f 0%, #3b7dd8 100%)",
//               }}
//             >
//               {isSharing ? (
//                 <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//               ) : (
//                 <>
//                   <Share2 size={15} />
//                   {selectedItems.length > 1
//                     ? `Share (${selectedItems.length})`
//                     : "Share"}
//                 </>
//               )}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* ── Full-screen viewer (above modal, z-70) ── */}
//       {viewerAsset && (
//         <AssetViewer
//           asset={viewerAsset}
//           activeTab={activeTab}
//           onClose={() => setViewerAsset(null)}
//         />
//       )}
//     </>
//   );
// };

// export default CollateralModal;
