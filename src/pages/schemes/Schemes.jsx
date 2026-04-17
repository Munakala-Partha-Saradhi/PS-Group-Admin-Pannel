import React, { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  TrendingUp,
  Calendar,
  FileText,
  X,
  Download,
  Share2,
  AlertCircle,
  Star,
  Info,
  Plus,
  Pencil,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  getCurrentFiscalPeriod,
  AVAILABLE_YEARS,
  AVAILABLE_QUARTERS,
  PDF_PATHS,
  getSchemeData,
  formatCurrency,
} from "../../utils/schemesConfig";

/* ─── HELPERS ─── */
const getAllProjects = (projects = {}) =>
  Object.values(projects).flat().filter(Boolean);

const getReimbursementLabel = (val) => {
  if (val === "NA" || val === "N/A" || val === null || val === undefined)
    return "N/A";
  return typeof val === "number" ? `Upto ${val}%` : val;
};

/* ─── DROPDOWN ─── */
function Dropdown({ label, value, options, onSelect, icon: Icon }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selectedLabel =
    options.find((o) => (o.id || o) === value)?.label || value;

  return (
    <div ref={ref} className="relative flex-1">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50 transition-all shadow-sm"
      >
        <div className="flex items-center gap-2 min-w-0">
          {Icon && <Icon size={13} className="text-[#2459B6] shrink-0" />}
          <div className="text-left min-w-0">
            <p className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold leading-none mb-0.5">
              {label}
            </p>
            <p className="text-xs font-bold text-gray-800 truncate leading-none">
              {selectedLabel}
            </p>
          </div>
        </div>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={13} className="text-gray-400 shrink-0" />
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.12 }}
            className="absolute top-full left-0 right-0 mt-1 z-50 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden"
          >
            {options.map((opt) => {
              const optId = opt.id || opt;
              const optLabel = opt.label || opt;
              const isSelected = value === optId;
              return (
                <button
                  key={optId}
                  onClick={() => {
                    onSelect(optId);
                    setOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 text-xs transition-all flex items-center justify-between border-b border-gray-50 last:border-0
                    ${
                      isSelected
                        ? "bg-blue-50 text-[#173B7A] font-bold"
                        : "text-gray-700 hover:bg-gray-50 font-medium"
                    }`}
                >
                  {optLabel}
                  {isSelected && (
                    <div className="w-1.5 h-1.5 rounded-full bg-[#2459B6]" />
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── TIER CARD ─── */
function TierCard({ slab, hasReimbursement }) {
  const label = slab.units || slab.area || "";
  const reimbAmt =
    hasReimbursement &&
    slab.reimbursementAmount !== "NA" &&
    slab.reimbursementAmount !== "N/A"
      ? formatCurrency(slab.reimbursementAmount)
      : null;

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-2.5 flex flex-col gap-1.5 hover:border-blue-200 hover:shadow-sm transition-all">
      <div className="flex items-center justify-between">
        <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-50 text-[#173B7A]">
          Tier {slab.tier}
        </span>
        <span className="text-sm font-black text-[#2459B6]">
          {slab.payoutPercentage}%
        </span>
      </div>
      <p className="text-[11px] font-semibold text-gray-700 leading-tight">
        {label}
      </p>
      {hasReimbursement && (
        <div className="border-t border-gray-100 pt-1.5 space-y-1">
          <div className="flex justify-between items-center text-[10px]">
            <span className="text-gray-400">Reimb.</span>
            <span className="font-bold text-gray-600">
              {getReimbursementLabel(slab.reimbursementPercentage)}
            </span>
          </div>
          {reimbAmt && (
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-gray-400">Max</span>
              <span className="font-bold text-emerald-600">{reimbAmt}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ─── SEGMENT CARD ─── */
function SegmentCard({ segment, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  const projects = getAllProjects(segment.projects);
  const hasReimbursement = segment.slabs?.some(
    (s) =>
      s.reimbursementPercentage !== "NA" &&
      s.reimbursementPercentage !== "N/A" &&
      s.reimbursementPercentage !== null,
  );
  const textLight = segment.textLight;
  const gradStyle = {
    background: `linear-gradient(135deg, ${segment.gradient?.[0] || "#173B7A"}, ${segment.gradient?.[1] || "#2459B6"})`,
  };

  return (
    <div className="rounded-xl overflow-hidden mb-3 shadow-sm border border-black/5">
      <div
        style={gradStyle}
        className="px-4 py-3 cursor-pointer select-none"
        onClick={() => setOpen(!open)}
      >
        <div className="flex justify-between items-center gap-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <p
                className={`text-xs font-bold ${textLight ? "text-white" : "text-gray-800"}`}
              >
                {segment.name}
              </p>
              {segment.badge && (
                <span className="px-1.5 py-0.5 rounded text-[8px] font-black tracking-widest bg-yellow-300 text-blue-900 uppercase">
                  {segment.badge}
                </span>
              )}
            </div>
            {(segment.note || segment.description) && (
              <p
                className={`text-[9px] mt-0.5 ${textLight ? "text-white/60" : "text-gray-500"}`}
              >
                {segment.note || segment.description}
              </p>
            )}
            <div className="flex flex-wrap gap-1 mt-1.5">
              {projects.map((p) => (
                <span
                  key={p}
                  className={`px-1.5 py-0.5 rounded text-[9px] font-medium
                    ${textLight ? "bg-white/25 text-white" : "bg-black/10 text-gray-700"}`}
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {segment.digitalLimit && (
              <div
                className={`text-right ${textLight ? "text-white/90" : "text-gray-600"}`}
              >
                <p className="text-[8px] uppercase tracking-wide opacity-60 font-semibold">
                  Digital Limit
                </p>
                <p className="text-xs font-black">
                  {formatCurrency(segment.digitalLimit)}
                </p>
              </div>
            )}
            <motion.div
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown
                size={14}
                className={textLight ? "text-white/70" : "text-gray-500"}
              />
            </motion.div>
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden bg-gray-50"
          >
            <div className="px-4 py-3">
              <div
                className={`grid gap-2 ${
                  segment.slabs?.length >= 5
                    ? "grid-cols-3 xl:grid-cols-5"
                    : segment.slabs?.length === 4
                      ? "grid-cols-2 lg:grid-cols-4"
                      : segment.slabs?.length === 3
                        ? "grid-cols-3"
                        : "grid-cols-2"
                }`}
              >
                {segment.slabs?.map((slab, i) => (
                  <TierCard
                    key={i}
                    slab={slab}
                    hasReimbursement={hasReimbursement}
                  />
                ))}
              </div>
              {segment.executiveIncentive && (
                <div
                  className="mt-3 rounded-lg px-3 py-2 flex justify-between items-center"
                  style={{
                    background: "linear-gradient(135deg, #173B7A, #2459B6)",
                  }}
                >
                  <div className="flex items-center gap-1.5 text-white">
                    <Star size={11} className="text-yellow-300" />
                    <span className="text-xs font-semibold">
                      Executive Incentive
                    </span>
                  </div>
                  <span className="text-xs font-black text-yellow-300">
                    {formatCurrency(segment.executiveIncentive.amount)} / unit
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="text-center text-[10px] text-gray-400 py-1.5 bg-white border-t border-gray-100 cursor-pointer hover:bg-gray-50 hover:text-gray-600 transition-colors font-medium"
        onClick={() => setOpen(!open)}
      >
        {open ? "▲ Collapse" : "▼ View details"}
      </div>
    </div>
  );
}

/* ─── AOP SECTION ─── */
function AOPSection({ aopData }) {
  const [open, setOpen] = useState(false);
  if (!aopData || aopData.length === 0) return null;

  return (
    <div className="rounded-xl overflow-hidden mb-3 border border-gray-200 bg-white">
      <button
        className="w-full flex items-center justify-between px-4 py-2.5 text-left hover:bg-gray-50 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-center gap-2">
          <TrendingUp size={13} className="text-[#FB923C]" />
          <span className="text-xs font-bold text-gray-800">
            Annual Operating Plan (AOP)
          </span>
          <span className="text-[9px] text-gray-400 hidden sm:inline font-medium">
            10 Months · Mar – Dec 2025
          </span>
        </div>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={13} className="text-gray-400" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-3 grid grid-cols-2 gap-1.5 border-t border-gray-100">
              {aopData.map((aop, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center py-2 px-2.5 rounded-lg bg-gray-50 border border-gray-200"
                >
                  <span className="text-[10px] text-gray-700 font-medium">
                    {aop.range}
                  </span>
                  <span className="text-[10px] font-black text-emerald-600">
                    {aop.payout}%
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── TERMS MODAL ─── */
function TermsModal({ scheme, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
      style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ type: "spring", damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#1a1a28] border border-white/10 rounded-t-2xl sm:rounded-xl w-full max-w-md max-h-[80vh] flex flex-col overflow-hidden shadow-2xl"
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <FileText size={13} className="text-[#FB923C]" />
            <span className="font-bold text-white text-xs">
              Terms & Conditions
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/10 transition-colors"
          >
            <X size={14} className="text-white/60" />
          </button>
        </div>
        <div className="overflow-y-auto flex-1 px-4 py-3 space-y-2.5 scrollbar-hide">
          <p className="text-[10px] text-white/40 font-medium">
            {scheme.programTitle} · {scheme.period}
          </p>
          {scheme.termsAndConditions?.map((t, i) => (
            <div key={t.id || i} className="flex gap-2.5">
              <div className="shrink-0 w-4 h-4 rounded-full bg-[#FB923C]/15 flex items-center justify-center mt-0.5">
                <span className="text-[8px] font-black text-[#FB923C]">
                  {i + 1}
                </span>
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed">
                {t.condition}
              </p>
            </div>
          ))}
          {scheme.disclaimer && (
            <div className="mt-3 p-2.5 rounded-lg bg-red-500/8 border border-red-500/20">
              <p className="text-[9px] text-red-400 font-bold mb-1 uppercase tracking-wide">
                Disclaimer
              </p>
              <p className="text-[10px] text-white/50 leading-relaxed">
                {scheme.disclaimer}
              </p>
            </div>
          )}
          <p className="text-center text-[10px] text-white/25 pt-1 pb-2">
            {scheme.contactInfo?.website}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── PDF VIEWER MODAL ─── */
function PdfModal({ pdfKey, quarter, year, onClose }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const pdfPath = PDF_PATHS[pdfKey] || PDF_PATHS["Q4"];

  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = pdfPath;
    a.download = `PS_Group_${pdfKey}_Incentive_Program.pdf`;
    a.click();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `PS Group ${pdfKey} Incentive Program`,
          url: window.location.href,
        });
      } catch {}
    } else {
      await navigator.clipboard.writeText(window.location.href);
      alert("Link copied!");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col"
      style={{ background: "rgba(0,0,0,0.97)" }}
    >
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#1a1a28] shrink-0">
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
        >
          <X size={16} className="text-white/70" />
        </button>
        <div className="text-center">
          <p className="text-xs font-bold text-white">Scheme Details</p>
          <p className="text-[10px] text-white/40">
            {year} ·{" "}
            {AVAILABLE_QUARTERS.find((q) => q.id === quarter)?.label || quarter}
          </p>
        </div>
        <div className="flex gap-1">
          <button
            onClick={handleShare}
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
          >
            <Share2 size={14} className="text-white/70" />
          </button>
          <button
            onClick={handleDownload}
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
          >
            <Download size={14} className="text-white/70" />
          </button>
        </div>
      </div>
      <div className="flex-1 relative bg-white">
        {loading && !error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1a1a28] z-10 gap-3">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-7 h-7 border-2 border-[#FB923C] border-t-transparent rounded-full"
            />
            <p className="text-white/50 text-xs">Loading PDF...</p>
          </div>
        )}
        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1a1a28] z-10 gap-3">
            <AlertCircle size={32} className="text-red-400" />
            <p className="text-white/60 text-xs">Could not load PDF</p>
            <button
              onClick={handleDownload}
              className="px-3 py-1.5 rounded-lg bg-[#FB923C] text-white text-xs font-bold hover:bg-[#f97316] transition-colors flex items-center gap-1.5"
            >
              <Download size={12} /> Download Instead
            </button>
          </div>
        )}
        <iframe
          src={pdfPath}
          className="w-full h-full border-0"
          onLoad={() => setLoading(false)}
          onError={() => {
            setLoading(false);
            setError(true);
          }}
          title="Incentive Program PDF"
        />
      </div>
    </motion.div>
  );
}

/* ─── MAIN ─── */
export default function Schemes() {
  const { fiscalYear: defaultYear, quarter: defaultQuarter } =
    getCurrentFiscalPeriod();
  const [selectedYear, setSelectedYear] = useState(defaultYear);
  const [selectedQuarter, setSelectedQuarter] = useState("Q4");
  const [showTerms, setShowTerms] = useState(false);
  const [showPdf, setShowPdf] = useState(false);
  const navigate = useNavigate();

  const schemeData = useMemo(() => {
    const data = getSchemeData(selectedYear, selectedQuarter);
    return data !== null ? data : getSchemeData("2025-26", "Q4");
  }, [selectedYear, selectedQuarter]);

  const isCurrentPeriod =
    selectedYear === defaultYear && selectedQuarter === defaultQuarter;
  const quarterLabel =
    AVAILABLE_QUARTERS.find((q) => q.id === selectedQuarter)?.label ||
    selectedQuarter;

  return (
    <>
      <div className="h-full flex flex-col overflow-hidden">
        {/* Heading */}
        <div className="px-4 pt-6 pb-0 shrink-0">
          <div className="flex items-center justify-between">
            <h1 className="font-playfair font-bold text-xl text-white tracking-wide mb-2">
              Schemes
            </h1>
            <div className="flex gap-2 mb-2">
              {/* Edit current scheme */}
              <button
                onClick={() => navigate(`/schemes/${encodeURIComponent(selectedYear)}/${selectedQuarter}/edit`)}
                className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm border border-white/30 text-white px-3 py-2 rounded-xl text-xs font-semibold hover:bg-white/30 transition"
              >
                <Pencil size={13} /> Edit
              </button>
              {/* New scheme */}
              <button
                onClick={() => navigate("/schemes/new")}
                className="flex items-center gap-1.5 bg-white text-bluetheme px-3 py-2 rounded-xl text-xs font-semibold hover:bg-white/90 transition shadow-sm"
              >
                <Plus size={13} /> New Scheme
              </button>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="px-4 pt-2 pb-2 shrink-0 space-y-2">
          <div className="flex gap-2">
            <Dropdown
              label="Fiscal Year"
              value={selectedYear}
              options={AVAILABLE_YEARS.map((y) => ({ id: y, label: y }))}
              onSelect={setSelectedYear}
              icon={Calendar}
            />
            <Dropdown
              label="Quarter"
              value={selectedQuarter}
              options={AVAILABLE_QUARTERS}
              onSelect={setSelectedQuarter}
              icon={TrendingUp}
            />
          </div>
          <div className="flex items-center gap-1.5 py-1">
            <div
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${isCurrentPeriod ? "bg-emerald-400" : "bg-[#FB923C]"}`}
            />
            <span className="text-[11px] text-white/50 font-medium">
              {isCurrentPeriod
                ? "Current Quarter"
                : `Viewing: ${selectedYear} · ${quarterLabel}`}
            </span>
          </div>
        </div>

        {/* Hero */}
        <div className="px-4 mb-2 py-1 shrink-0">
          <div className="rounded-xl px-3 py-2.5 border border-white/10 bg-white/5">
            <p className="text-[9px] font-black tracking-[0.18em] text-[#FB923C] uppercase mb-0.5">
              {schemeData?.tagline || "ONWARD. TOGETHER. UPWARD."}
            </p>
            <p className="text-sm font-bold text-white leading-snug">
              {schemeData?.programTitle || "Incentive Program"}
            </p>
            <p className="text-[10px] text-white/40 mt-0.5 font-medium">
              {schemeData?.period || ""}
            </p>
          </div>
        </div>

        {/* Scroll area */}
        <div className="flex-1 overflow-y-auto scrollbar-hide px-4 pb-3">
          {schemeData?.segments?.map((segment, i) => (
            <SegmentCard
              key={segment.id || i}
              segment={segment}
              defaultOpen={i === 0}
            />
          ))}

          {schemeData?.annualOperatingPlan?.length > 0 && (
            <AOPSection aopData={schemeData.annualOperatingPlan} />
          )}

          <div className="space-y-2 mt-1">
            <button
              onClick={() => setShowPdf(true)}
              className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl border-2 border-[#FB923C] text-[#FB923C] font-bold text-xs hover:bg-[#FB923C]/10 transition-all active:scale-[0.98]"
            >
              <FileText size={13} />
              View Full Terms & Details
            </button>
            <button
              onClick={() => setShowTerms(true)}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl border border-white/10 text-white/40 text-[11px] font-medium hover:bg-white/5 hover:text-white/60 transition-all"
            >
              <Info size={11} />
              Terms & Conditions
            </button>
          </div>

          <div className="text-center mt-4 pb-1">
            <p className="text-[10px] text-white/20 font-medium">
              PS Group · {schemeData?.contactInfo?.website || "www.psgroup.in"}
            </p>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showTerms && schemeData && (
          <TermsModal scheme={schemeData} onClose={() => setShowTerms(false)} />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showPdf && schemeData && (
          <PdfModal
            pdfKey={schemeData.pdfKey}
            quarter={selectedQuarter}
            year={selectedYear}
            onClose={() => setShowPdf(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}



// import React, { useState, useMemo, useRef, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   ChevronDown,
//   TrendingUp,
//   Calendar,
//   FileText,
//   X,
//   Download,
//   Share2,
//   AlertCircle,
//   Star,
//   Info,
// } from "lucide-react";
// import {
//   getCurrentFiscalPeriod,
//   AVAILABLE_YEARS,
//   AVAILABLE_QUARTERS,
//   PDF_PATHS,
//   getSchemeData,
//   formatCurrency,
// } from "../../utils/schemesConfig";

// /* ─── HELPERS ─── */
// const getAllProjects = (projects = {}) =>
//   Object.values(projects).flat().filter(Boolean);

// const getReimbursementLabel = (val) => {
//   if (val === "NA" || val === "N/A" || val === null || val === undefined)
//     return "N/A";
//   return typeof val === "number" ? `Upto ${val}%` : val;
// };

// /* ─── DROPDOWN ─── */
// function Dropdown({ label, value, options, onSelect, icon: Icon }) {
//   const [open, setOpen] = useState(false);
//   const ref = useRef(null);

//   useEffect(() => {
//     const handler = (e) => {
//       if (ref.current && !ref.current.contains(e.target)) setOpen(false);
//     };
//     document.addEventListener("mousedown", handler);
//     return () => document.removeEventListener("mousedown", handler);
//   }, []);

//   const selectedLabel =
//     options.find((o) => (o.id || o) === value)?.label || value;

//   return (
//     <div ref={ref} className="relative flex-1">
//       {/* White bg, dark text button */}
//       <button
//         onClick={() => setOpen(!open)}
//         className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50 transition-all shadow-sm"
//       >
//         <div className="flex items-center gap-2 min-w-0">
//           {Icon && <Icon size={13} className="text-[#2459B6] shrink-0" />}
//           <div className="text-left min-w-0">
//             <p className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold leading-none mb-0.5">
//               {label}
//             </p>
//             <p className="text-xs font-bold text-gray-800 truncate leading-none">
//               {selectedLabel}
//             </p>
//           </div>
//         </div>
//         <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
//           <ChevronDown size={13} className="text-gray-400 shrink-0" />
//         </motion.div>
//       </button>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0, y: -4, scale: 0.97 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: -4, scale: 0.97 }}
//             transition={{ duration: 0.12 }}
//             className="absolute top-full left-0 right-0 mt-1 z-50 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden"
//           >
//             {options.map((opt) => {
//               const optId = opt.id || opt;
//               const optLabel = opt.label || opt;
//               const isSelected = value === optId;
//               return (
//                 <button
//                   key={optId}
//                   onClick={() => { onSelect(optId); setOpen(false); }}
//                   className={`w-full text-left px-3 py-2.5 text-xs transition-all flex items-center justify-between border-b border-gray-50 last:border-0
//                     ${isSelected
//                       ? "bg-blue-50 text-[#173B7A] font-bold"
//                       : "text-gray-700 hover:bg-gray-50 font-medium"
//                     }`}
//                 >
//                   {optLabel}
//                   {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-[#2459B6]" />}
//                 </button>
//               );
//             })}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

// /* ─── TIER CARD ─── */
// function TierCard({ slab, hasReimbursement }) {
//   const label = slab.units || slab.area || "";
//   const reimbAmt =
//     hasReimbursement &&
//     slab.reimbursementAmount !== "NA" &&
//     slab.reimbursementAmount !== "N/A"
//       ? formatCurrency(slab.reimbursementAmount)
//       : null;

//   return (
//     <div className="rounded-lg border border-gray-200 bg-white p-2.5 flex flex-col gap-1.5 hover:border-blue-200 hover:shadow-sm transition-all">
//       <div className="flex items-center justify-between">
//         <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-50 text-[#173B7A]">
//           Tier {slab.tier}
//         </span>
//         <span className="text-sm font-black text-[#2459B6]">
//           {slab.payoutPercentage}%
//         </span>
//       </div>
//       <p className="text-[11px] font-semibold text-gray-700 leading-tight">{label}</p>
//       {hasReimbursement && (
//         <div className="border-t border-gray-100 pt-1.5 space-y-1">
//           <div className="flex justify-between items-center text-[10px]">
//             <span className="text-gray-400">Reimb.</span>
//             <span className="font-bold text-gray-600">
//               {getReimbursementLabel(slab.reimbursementPercentage)}
//             </span>
//           </div>
//           {reimbAmt && (
//             <div className="flex justify-between items-center text-[10px]">
//               <span className="text-gray-400">Max</span>
//               <span className="font-bold text-emerald-600">{reimbAmt}</span>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// /* ─── SEGMENT CARD ─── */
// function SegmentCard({ segment, defaultOpen }) {
//   const [open, setOpen] = useState(defaultOpen);
//   const projects = getAllProjects(segment.projects);
//   const hasReimbursement = segment.slabs?.some(
//     (s) =>
//       s.reimbursementPercentage !== "NA" &&
//       s.reimbursementPercentage !== "N/A" &&
//       s.reimbursementPercentage !== null
//   );
//   const textLight = segment.textLight;
//   const gradStyle = {
//     background: `linear-gradient(135deg, ${segment.gradient?.[0] || "#173B7A"}, ${segment.gradient?.[1] || "#2459B6"})`,
//   };

//   return (
//     <div className="rounded-xl overflow-hidden mb-3 shadow-sm border border-black/5">
//       <div
//         style={gradStyle}
//         className="px-4 py-3 cursor-pointer select-none"
//         onClick={() => setOpen(!open)}
//       >
//         <div className="flex justify-between items-center gap-2">
//           <div className="flex-1 min-w-0">
//             <div className="flex items-center gap-2 flex-wrap">
//               <p className={`text-xs font-bold ${textLight ? "text-white" : "text-gray-800"}`}>
//                 {segment.name}
//               </p>
//               {segment.badge && (
//                 <span className="px-1.5 py-0.5 rounded text-[8px] font-black tracking-widest bg-yellow-300 text-blue-900 uppercase">
//                   {segment.badge}
//                 </span>
//               )}
//             </div>
//             {(segment.note || segment.description) && (
//               <p className={`text-[9px] mt-0.5 ${textLight ? "text-white/60" : "text-gray-500"}`}>
//                 {segment.note || segment.description}
//               </p>
//             )}
//             <div className="flex flex-wrap gap-1 mt-1.5">
//               {projects.map((p) => (
//                 <span
//                   key={p}
//                   className={`px-1.5 py-0.5 rounded text-[9px] font-medium
//                     ${textLight ? "bg-white/25 text-white" : "bg-black/10 text-gray-700"}`}
//                 >
//                   {p}
//                 </span>
//               ))}
//             </div>
//           </div>
//           <div className="flex items-center gap-2 shrink-0">
//             {segment.digitalLimit && (
//               <div className={`text-right ${textLight ? "text-white/90" : "text-gray-600"}`}>
//                 <p className="text-[8px] uppercase tracking-wide opacity-60 font-semibold">Digital Limit</p>
//                 <p className="text-xs font-black">{formatCurrency(segment.digitalLimit)}</p>
//               </div>
//             )}
//             <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
//               <ChevronDown size={14} className={textLight ? "text-white/70" : "text-gray-500"} />
//             </motion.div>
//           </div>
//         </div>
//       </div>

//       <AnimatePresence initial={false}>
//         {open && (
//           <motion.div
//             key="content"
//             initial={{ height: 0, opacity: 0 }}
//             animate={{ height: "auto", opacity: 1 }}
//             exit={{ height: 0, opacity: 0 }}
//             transition={{ duration: 0.25, ease: "easeInOut" }}
//             className="overflow-hidden bg-gray-50"
//           >
//             <div className="px-4 py-3">
//               <div
//                 className={`grid gap-2 ${
//                   segment.slabs?.length >= 5
//                     ? "grid-cols-3 xl:grid-cols-5"
//                     : segment.slabs?.length === 4
//                     ? "grid-cols-2 lg:grid-cols-4"
//                     : segment.slabs?.length === 3
//                     ? "grid-cols-3"
//                     : "grid-cols-2"
//                 }`}
//               >
//                 {segment.slabs?.map((slab, i) => (
//                   <TierCard key={i} slab={slab} hasReimbursement={hasReimbursement} />
//                 ))}
//               </div>
//               {segment.executiveIncentive && (
//                 <div
//                   className="mt-3 rounded-lg px-3 py-2 flex justify-between items-center"
//                   style={{ background: "linear-gradient(135deg, #173B7A, #2459B6)" }}
//                 >
//                   <div className="flex items-center gap-1.5 text-white">
//                     <Star size={11} className="text-yellow-300" />
//                     <span className="text-xs font-semibold">Executive Incentive</span>
//                   </div>
//                   <span className="text-xs font-black text-yellow-300">
//                     {formatCurrency(segment.executiveIncentive.amount)} / unit
//                   </span>
//                 </div>
//               )}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <div
//         className="text-center text-[10px] text-gray-400 py-1.5 bg-white border-t border-gray-100 cursor-pointer hover:bg-gray-50 hover:text-gray-600 transition-colors font-medium"
//         onClick={() => setOpen(!open)}
//       >
//         {open ? "▲ Collapse" : "▼ View details"}
//       </div>
//     </div>
//   );
// }

// /* ─── AOP SECTION ─── */
// function AOPSection({ aopData }) {
//   const [open, setOpen] = useState(false);
//   if (!aopData || aopData.length === 0) return null;

//   return (
//     <div className="rounded-xl overflow-hidden mb-3 border border-white/10 bg-white/5">
//       <button
//         className="w-full flex items-center justify-between px-4 py-2.5 text-left hover:bg-white/5 transition-colors"
//         onClick={() => setOpen(!open)}
//       >
//         <div className="flex items-center gap-2">
//           <TrendingUp size={13} className="text-[#FB923C]" />
//           <span className="text-xs font-bold text-white">Annual Operating Plan (AOP)</span>
//           <span className="text-[9px] text-white/40 hidden sm:inline font-medium">
//             10 Months · Mar – Dec 2025
//           </span>
//         </div>
//         <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
//           <ChevronDown size={13} className="text-white/40" />
//         </motion.div>
//       </button>

//       <AnimatePresence initial={false}>
//         {open && (
//           <motion.div
//             initial={{ height: 0, opacity: 0 }}
//             animate={{ height: "auto", opacity: 1 }}
//             exit={{ height: 0, opacity: 0 }}
//             transition={{ duration: 0.25 }}
//             className="overflow-hidden"
//           >
//             <div className="px-4 pb-3 grid grid-cols-2 gap-1.5">
//               {aopData.map((aop, i) => (
//                 <div
//                   key={i}
//                   className="flex justify-between items-center py-2 px-2.5 rounded-lg bg-white/6 border border-white/8"
//                 >
//                   <span className="text-[10px] text-white/70 font-medium">{aop.range}</span>
//                   <span className="text-[10px] font-black text-emerald-400">{aop.payout}%</span>
//                 </div>
//               ))}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

// /* ─── TERMS MODAL ─── */
// function TermsModal({ scheme, onClose }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
//       style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(6px)" }}
//       onClick={onClose}
//     >
//       <motion.div
//         initial={{ y: 40, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         exit={{ y: 40, opacity: 0 }}
//         transition={{ type: "spring", damping: 28 }}
//         onClick={(e) => e.stopPropagation()}
//         className="bg-[#1a1a28] border border-white/10 rounded-t-2xl sm:rounded-xl w-full max-w-md max-h-[80vh] flex flex-col overflow-hidden shadow-2xl"
//       >
//         <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
//           <div className="flex items-center gap-2">
//             <FileText size={13} className="text-[#FB923C]" />
//             <span className="font-bold text-white text-xs">Terms & Conditions</span>
//           </div>
//           <button onClick={onClose} className="p-1 rounded-full hover:bg-white/10 transition-colors">
//             <X size={14} className="text-white/60" />
//           </button>
//         </div>
//         <div className="overflow-y-auto flex-1 px-4 py-3 space-y-2.5 scrollbar-hide">
//           <p className="text-[10px] text-white/40 font-medium">
//             {scheme.programTitle} · {scheme.period}
//           </p>
//           {scheme.termsAndConditions?.map((t, i) => (
//             <div key={t.id || i} className="flex gap-2.5">
//               <div className="shrink-0 w-4 h-4 rounded-full bg-[#FB923C]/15 flex items-center justify-center mt-0.5">
//                 <span className="text-[8px] font-black text-[#FB923C]">{i + 1}</span>
//               </div>
//               <p className="text-[11px] text-white/70 leading-relaxed">{t.condition}</p>
//             </div>
//           ))}
//           {scheme.disclaimer && (
//             <div className="mt-3 p-2.5 rounded-lg bg-red-500/8 border border-red-500/20">
//               <p className="text-[9px] text-red-400 font-bold mb-1 uppercase tracking-wide">Disclaimer</p>
//               <p className="text-[10px] text-white/50 leading-relaxed">{scheme.disclaimer}</p>
//             </div>
//           )}
//           <p className="text-center text-[10px] text-white/25 pt-1 pb-2">
//             {scheme.contactInfo?.website}
//           </p>
//         </div>
//       </motion.div>
//     </motion.div>
//   );
// }

// /* ─── PDF VIEWER MODAL ─── */
// function PdfModal({ pdfKey, quarter, year, onClose }) {
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(false);
//   const pdfPath = PDF_PATHS[pdfKey] || PDF_PATHS["Q1"];

//   const handleDownload = () => {
//     const a = document.createElement("a");
//     a.href = pdfPath;
//     a.download = `PS_Group_${pdfKey}_Incentive_Program.pdf`;
//     a.click();
//   };

//   const handleShare = async () => {
//     if (navigator.share) {
//       try {
//         await navigator.share({ title: `PS Group ${pdfKey} Incentive Program`, url: window.location.href });
//       } catch {}
//     } else {
//       await navigator.clipboard.writeText(window.location.href);
//       alert("Link copied!");
//     }
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       className="fixed inset-0 z-50 flex flex-col"
//       style={{ background: "rgba(0,0,0,0.97)" }}
//     >
//       <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#1a1a28] shrink-0">
//         <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors">
//           <X size={16} className="text-white/70" />
//         </button>
//         <div className="text-center">
//           <p className="text-xs font-bold text-white">Scheme Details</p>
//           <p className="text-[10px] text-white/40">
//             {year} · {AVAILABLE_QUARTERS.find((q) => q.id === quarter)?.label || quarter}
//           </p>
//         </div>
//         <div className="flex gap-1">
//           <button onClick={handleShare} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors">
//             <Share2 size={14} className="text-white/70" />
//           </button>
//           <button onClick={handleDownload} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors">
//             <Download size={14} className="text-white/70" />
//           </button>
//         </div>
//       </div>
//       <div className="flex-1 relative bg-white">
//         {loading && !error && (
//           <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1a1a28] z-10 gap-3">
//             <motion.div
//               animate={{ rotate: 360 }}
//               transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
//               className="w-7 h-7 border-2 border-[#FB923C] border-t-transparent rounded-full"
//             />
//             <p className="text-white/50 text-xs">Loading PDF...</p>
//           </div>
//         )}
//         {error && (
//           <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1a1a28] z-10 gap-3">
//             <AlertCircle size={32} className="text-red-400" />
//             <p className="text-white/60 text-xs">Could not load PDF</p>
//             <button
//               onClick={handleDownload}
//               className="px-3 py-1.5 rounded-lg bg-[#FB923C] text-white text-xs font-bold hover:bg-[#f97316] transition-colors flex items-center gap-1.5"
//             >
//               <Download size={12} /> Download Instead
//             </button>
//           </div>
//         )}
//         <iframe
//           src={pdfPath}
//           className="w-full h-full border-0"
//           onLoad={() => setLoading(false)}
//           onError={() => { setLoading(false); setError(true); }}
//           title="Incentive Program PDF"
//         />
//       </div>
//     </motion.div>
//   );
// }

// /* ─── MAIN ─── */
// export default function Schemes() {
//   const { fiscalYear: defaultYear, quarter: defaultQuarter } = getCurrentFiscalPeriod();
//   const [selectedYear, setSelectedYear] = useState(defaultYear);
//   const [selectedQuarter, setSelectedQuarter] = useState(defaultQuarter);
//   const [showTerms, setShowTerms] = useState(false);
//   const [showPdf, setShowPdf] = useState(false);

//   const schemeData = useMemo(() => {
//     const data = getSchemeData(selectedYear, selectedQuarter);
//     return data !== null ? data : getSchemeData("2025-26", "Q4");
//   }, [selectedYear, selectedQuarter]);

//   const isCurrentPeriod = selectedYear === defaultYear && selectedQuarter === defaultQuarter;
//   const quarterLabel = AVAILABLE_QUARTERS.find((q) => q.id === selectedQuarter)?.label || selectedQuarter;

//   return (
//     <>
//       <div className="h-full flex flex-col overflow-hidden">

//         {/* Controls */}
//         <div className="px-4 pt-3 pb-2 shrink-0 space-y-2">
//           <div className="flex gap-2">
//             <Dropdown
//               label="Fiscal Year"
//               value={selectedYear}
//               options={AVAILABLE_YEARS.map((y) => ({ id: y, label: y }))}
//               onSelect={setSelectedYear}
//               icon={Calendar}
//             />
//             <Dropdown
//               label="Quarter"
//               value={selectedQuarter}
//               options={AVAILABLE_QUARTERS}
//               onSelect={setSelectedQuarter}
//               icon={TrendingUp}
//             />
//           </div>
//           <div className="flex items-center gap-1.5">
//             <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${isCurrentPeriod ? "bg-emerald-400" : "bg-[#FB923C]"}`} />
//             <span className="text-[10px] text-white/50 font-medium">
//               {isCurrentPeriod ? "Current Quarter" : `Viewing: ${selectedYear} · ${quarterLabel}`}
//             </span>
//           </div>
//         </div>

//         {/* Hero */}
//         <div className="px-4 mb-2 shrink-0">
//           <div className="rounded-xl px-3 py-2.5 border border-white/10 bg-white/5">
//             <p className="text-[9px] font-black tracking-[0.18em] text-[#FB923C] uppercase mb-0.5">
//               {schemeData?.tagline || "ONWARD. TOGETHER. UPWARD."}
//             </p>
//             <p className="text-sm font-bold text-white leading-snug">
//               {schemeData?.programTitle || "Incentive Program"}
//             </p>
//             <p className="text-[10px] text-white/40 mt-0.5 font-medium">
//               {schemeData?.period || ""}
//             </p>
//           </div>
//         </div>

//         {/* Scroll area */}
//         <div className="flex-1 overflow-y-auto scrollbar-hide px-4 pb-3">
//           {schemeData?.segments?.map((segment, i) => (
//             <SegmentCard key={segment.id || i} segment={segment} defaultOpen={i === 0} />
//           ))}

//           {schemeData?.annualOperatingPlan?.length > 0 && (
//             <AOPSection aopData={schemeData.annualOperatingPlan} />
//           )}

//           <div className="space-y-2 mt-1">
//             <button
//               onClick={() => setShowPdf(true)}
//               className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl border-2 border-[#FB923C] text-[#FB923C] font-bold text-xs hover:bg-[#FB923C]/10 transition-all active:scale-[0.98]"
//             >
//               <FileText size={13} />
//               View Full Terms & Details
//             </button>
//             <button
//               onClick={() => setShowTerms(true)}
//               className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl border border-white/10 text-white/40 text-[11px] font-medium hover:bg-white/5 hover:text-white/60 transition-all"
//             >
//               <Info size={11} />
//               Terms & Conditions
//             </button>
//           </div>

//           <div className="text-center mt-4 pb-1">
//             <p className="text-[10px] text-white/20 font-medium">
//               PS Group · {schemeData?.contactInfo?.website || "www.psgroup.in"}
//             </p>
//           </div>
//         </div>
//       </div>

//       <AnimatePresence>
//         {showTerms && schemeData && (
//           <TermsModal scheme={schemeData} onClose={() => setShowTerms(false)} />
//         )}
//       </AnimatePresence>
//       <AnimatePresence>
//         {showPdf && schemeData && (
//           <PdfModal
//             pdfKey={schemeData.pdfKey}
//             quarter={selectedQuarter}
//             year={selectedYear}
//             onClose={() => setShowPdf(false)}
//           />
//         )}
//       </AnimatePresence>
//     </>
//   );
// }








// ----------------First Code ----------------

// import React, { useState } from "react";
// import { Share2, Star } from "lucide-react";
// import SchemesSection from "./schemesComponents/SchemesSection";

// const schemes = [
//   { units: "1–2 units", payout: "2%" },
//   { units: "3–4 units", payout: "2.25%" },
//   { units: "5–6 units", payout: "2.5%" },
//   { units: "7–8 units", payout: "2.75%" },
//   { units: "9–10 units", payout: "3%" },
//   { units: "11–14 units", payout: "3.5%" },
//   { units: "15 & above", payout: "4%" },
//   { units: "1–2 units", payout: "2%" },
//   { units: "3–4 units", payout: "2.25%" },
//   { units: "5–6 units", payout: "2.5%" },
//   { units: "7–8 units", payout: "2.75%" },
//   { units: "9–10 units", payout: "3%" },
//   { units: "11–14 units", payout: "3.5%" },
//   { units: "15 & above", payout: "4%" },
// ];

// const Schemes = () => {
//   return (
//     <>
//       <div className=" pt-6 px-6 text-gray-200 h-full">
//         <div className=" flex flex-col bg-black/30 rounded-t-2xl h-full">
//           {/* ================= STICKY TITLE ================= */}
//           <div className="px-6 py-6 text-center sticky top-0 z-20 rounded-t-2xl backdrop-blur-md">
//             <div className="flex justify-center gap-1 mb-2">
//               {[...Array(5)].map((_, i) => (
//                 <Star
//                   key={i}
//                   className="w-4 h-4 fill-yellow-400 text-yellow-400"
//                 />
//               ))}
//             </div>

//             <h1 className="text-sm md:text-base font-semibold">
//               For Premium Segment Projects
//             </h1>

//             <p className="text-xs text-gray-300 mt-1">
//               with starting value up to ₹2.5 Cr.
//             </p>
//           </div>

//           {/* ================= STICKY TABLE HEADER ================= */}
//           <div
//             className="mx-4 mt-3 mb-1 flex justify-between md:justify-around px-6 py-3
//   text-[11px] lg:text-xs text-gray-300 uppercase
//   bg-white/10
//   sticky top-28 z-10 backdrop-blur-md"
//           >
//             <span>No. of Units</span>
//             <span>Payout %</span>
//           </div>

//           {/* ================= SCROLLABLE TABLE BODY ================= */}
//           <SchemesSection schemes={schemes} />
//         </div>

//         {/* ================= STICKY SHARE BUTTON ================= */}
//         <div className="sticky bottom-6 z-40 flex justify-center mt-4">
//           <button
//             className="
//             flex items-center gap-2
//             px-10 md:px-12 py-2.5 md:py-3 rounded-full
//              bg-amber-500
//            text-white font-semibold text-xs md:text-sm
//             shadow-[0_8px_30px_rgba(245,158,11,0.45)]
//             transition
//           "
//           >
//             <Share2 className="w-4 h-4" />
//             Share Scheme
//           </button>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Schemes;

// import React, { useState, useMemo, useRef, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   ChevronDown,
//   TrendingUp,
//   Calendar,
//   FileText,
//   X,
//   Download,
//   Share2,
//   AlertCircle,
//   Star,
//   Info,
// } from "lucide-react";
// import {
//   getCurrentFiscalPeriod,
//   AVAILABLE_YEARS,
//   AVAILABLE_QUARTERS,
//   PDF_PATHS,
//   getSchemeData,
//   formatCurrency,
// } from "../../utils/schemesConfig";

// /* ─── HELPERS ─── */
// const getAllProjects = (projects = {}) =>
//   Object.values(projects).flat().filter(Boolean);

// const getReimbursementLabel = (val) => {
//   if (val === "NA" || val === "N/A" || val === null || val === undefined)
//     return "N/A";
//   return typeof val === "number" ? `Upto ${val}%` : val;
// };

// /* ─── DROPDOWN ─── */
// function Dropdown({ label, value, options, onSelect, icon: Icon }) {
//   const [open, setOpen] = useState(false);
//   const ref = useRef(null);

//   useEffect(() => {
//     const handler = (e) => {
//       if (ref.current && !ref.current.contains(e.target)) setOpen(false);
//     };
//     document.addEventListener("mousedown", handler);
//     return () => document.removeEventListener("mousedown", handler);
//   }, []);

//   const selectedLabel =
//     options.find((o) => (o.id || o) === value)?.label || value;

//   return (
//     <div ref={ref} className="relative flex-1">
//       <button
//         onClick={() => setOpen(!open)}
//         className="w-full flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-all"
//       >
//         <div className="flex items-center gap-1.5 min-w-0">
//           {Icon && <Icon size={12} className="text-[#FB923C] shrink-0" />}
//           <div className="text-left min-w-0">
//             <p className="text-[8px] uppercase tracking-widest text-white/40 font-medium leading-none mb-0.5">
//               {label}
//             </p>
//             <p className="text-xs font-semibold text-white truncate leading-none">
//               {selectedLabel}
//             </p>
//           </div>
//         </div>
//         <motion.div
//           animate={{ rotate: open ? 180 : 0 }}
//           transition={{ duration: 0.2 }}
//         >
//           <ChevronDown size={12} className="text-white/40 shrink-0" />
//         </motion.div>
//       </button>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0, y: -4, scale: 0.97 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: -4, scale: 0.97 }}
//             transition={{ duration: 0.12 }}
//             className="absolute top-full left-0 right-0 mt-1 z-50 bg-[#1C1C28] border border-white/10 rounded-lg shadow-2xl overflow-hidden"
//           >
//             {options.map((opt) => {
//               const optId = opt.id || opt;
//               const optLabel = opt.label || opt;
//               const isSelected = value === optId;
//               return (
//                 <button
//                   key={optId}
//                   onClick={() => {
//                     onSelect(optId);
//                     setOpen(false);
//                   }}
//                   className={`w-full text-left px-3 py-2 text-xs transition-all flex items-center justify-between
//                     ${
//                       isSelected
//                         ? "bg-[#FB923C]/15 text-[#FB923C] font-semibold"
//                         : "text-white/70 hover:bg-white/5 hover:text-white"
//                     }`}
//                 >
//                   {optLabel}
//                   {isSelected && (
//                     <div className="w-1 h-1 rounded-full bg-[#FB923C]" />
//                   )}
//                 </button>
//               );
//             })}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

// /* ─── TIER CARD ─── */
// function TierCard({ slab, hasReimbursement }) {
//   const label = slab.units || slab.area || "";
//   const reimbAmt =
//     hasReimbursement &&
//     slab.reimbursementAmount !== "NA" &&
//     slab.reimbursementAmount !== "N/A"
//       ? formatCurrency(slab.reimbursementAmount)
//       : null;

//   return (
//     <div className="rounded-lg border border-gray-200 bg-white p-2.5 flex flex-col gap-1.5 hover:shadow-sm transition-shadow">
//       <div className="flex items-center justify-between">
//         <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-50 text-blue-700">
//           T{slab.tier}
//         </span>
//         <span className="text-[10px] font-bold text-blue-600">
//           {slab.payoutPercentage}%
//         </span>
//       </div>
//       <p className="text-[10px] font-semibold text-gray-700 leading-tight">
//         {label}
//       </p>
//       {hasReimbursement && (
//         <div className="border-t border-gray-100 pt-1.5 space-y-1">
//           <div className="flex justify-between text-[9px]">
//             <span className="text-gray-400">Reimb.</span>
//             <span className="font-semibold text-gray-600">
//               {getReimbursementLabel(slab.reimbursementPercentage)}
//             </span>
//           </div>
//           {reimbAmt && (
//             <div className="flex justify-between text-[9px]">
//               <span className="text-gray-400">Max</span>
//               <span className="font-semibold text-emerald-600">{reimbAmt}</span>
//             </div>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

// /* ─── SEGMENT CARD ─── */
// function SegmentCard({ segment, defaultOpen }) {
//   const [open, setOpen] = useState(defaultOpen);
//   const projects = getAllProjects(segment.projects);
//   const hasReimbursement = segment.slabs?.some(
//     (s) =>
//       s.reimbursementPercentage !== "NA" &&
//       s.reimbursementPercentage !== "N/A" &&
//       s.reimbursementPercentage !== null
//   );
//   const textLight = segment.textLight;
//   const gradStyle = {
//     background: `linear-gradient(135deg, ${segment.gradient?.[0] || "#173B7A"}, ${segment.gradient?.[1] || "#2459B6"})`,
//   };

//   return (
//     <div className="rounded-xl overflow-hidden mb-3 shadow-sm border border-black/5">
//       {/* Header */}
//       <div
//         style={gradStyle}
//         className="px-4 py-3 cursor-pointer select-none"
//         onClick={() => setOpen(!open)}
//       >
//         <div className="flex justify-between items-center gap-2">
//           <div className="flex-1 min-w-0">
//             <div className="flex items-center gap-1.5 flex-wrap">
//               <p
//                 className={`text-xs font-bold leading-snug ${
//                   textLight ? "text-white" : "text-gray-800"
//                 }`}
//               >
//                 {segment.name}
//               </p>
//               {segment.badge && (
//                 <span className="px-1.5 py-0.5 rounded text-[8px] font-black tracking-widest bg-yellow-300 text-blue-900 uppercase">
//                   {segment.badge}
//                 </span>
//               )}
//             </div>
//             {segment.note && (
//               <p
//                 className={`text-[9px] mt-0.5 ${
//                   textLight ? "text-white/60" : "text-gray-500"
//                 }`}
//               >
//                 {segment.note}
//               </p>
//             )}
//             {segment.description && (
//               <p
//                 className={`text-[9px] mt-0.5 ${
//                   textLight ? "text-white/70" : "text-gray-500"
//                 }`}
//               >
//                 {segment.description}
//               </p>
//             )}
//             {/* Project tags */}
//             <div className="flex flex-wrap gap-1 mt-1.5">
//               {projects.map((p) => (
//                 <span
//                   key={p}
//                   className={`px-1.5 py-0.5 rounded text-[9px] font-medium
//                     ${
//                       textLight
//                         ? "bg-white/20 text-white"
//                         : "bg-black/10 text-gray-700"
//                     }`}
//                 >
//                   {p}
//                 </span>
//               ))}
//             </div>
//           </div>

//           <div className="flex items-center gap-2 shrink-0">
//             {segment.digitalLimit && (
//               <div
//                 className={`text-right ${
//                   textLight ? "text-white/80" : "text-gray-600"
//                 }`}
//               >
//                 <p className="text-[8px] uppercase tracking-wide opacity-70">
//                   Digital Limit
//                 </p>
//                 <p className="text-xs font-bold">
//                   {formatCurrency(segment.digitalLimit)}
//                 </p>
//               </div>
//             )}
//             <motion.div
//               animate={{ rotate: open ? 180 : 0 }}
//               transition={{ duration: 0.2 }}
//             >
//               <ChevronDown
//                 size={14}
//                 className={textLight ? "text-white/70" : "text-gray-500"}
//               />
//             </motion.div>
//           </div>
//         </div>
//       </div>

//       {/* Expanded Content */}
//       <AnimatePresence initial={false}>
//         {open && (
//           <motion.div
//             key="content"
//             initial={{ height: 0, opacity: 0 }}
//             animate={{ height: "auto", opacity: 1 }}
//             exit={{ height: 0, opacity: 0 }}
//             transition={{ duration: 0.25, ease: "easeInOut" }}
//             className="overflow-hidden bg-gray-50"
//           >
//             <div className="px-4 py-3">
//               {/* Slab Grid */}
//               <div
//                 className={`grid gap-2 ${
//                   segment.slabs?.length >= 4
//                     ? "grid-cols-2 lg:grid-cols-4"
//                     : segment.slabs?.length === 3
//                     ? "grid-cols-3"
//                     : "grid-cols-2"
//                 }`}
//               >
//                 {segment.slabs?.map((slab, i) => (
//                   <TierCard
//                     key={i}
//                     slab={slab}
//                     hasReimbursement={hasReimbursement}
//                   />
//                 ))}
//               </div>

//               {/* Executive Incentive */}
//               {segment.executiveIncentive && (
//                 <div
//                   className="mt-3 rounded-lg px-3 py-2 flex justify-between items-center text-xs font-semibold"
//                   style={{
//                     background: "linear-gradient(135deg, #3b82f6, #6366f1)",
//                   }}
//                 >
//                   <div className="flex items-center gap-1.5 text-white">
//                     <Star size={11} />
//                     <span>Executive Incentive</span>
//                   </div>
//                   <span className="text-white">
//                     {formatCurrency(segment.executiveIncentive.amount)} / unit
//                   </span>
//                 </div>
//               )}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* Toggle label */}
//       <div
//         className="text-center text-[10px] text-gray-400 py-1.5 bg-white border-t border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors"
//         onClick={() => setOpen(!open)}
//       >
//         {open ? "▲ Collapse" : "▼ View details"}
//       </div>
//     </div>
//   );
// }

// /* ─── AOP SECTION ─── */
// function AOPSection({ aopData }) {
//   const [open, setOpen] = useState(false);
//   if (!aopData || aopData.length === 0) return null;

//   return (
//     <div className="rounded-xl overflow-hidden mb-3 border border-white/10 bg-white/5">
//       <button
//         className="w-full flex items-center justify-between px-4 py-2.5 text-left hover:bg-white/5 transition-colors"
//         onClick={() => setOpen(!open)}
//       >
//         <div className="flex items-center gap-2">
//           <TrendingUp size={13} className="text-[#FB923C]" />
//           <span className="text-xs font-bold text-white">
//             Annual Operating Plan (AOP)
//           </span>
//           <span className="text-[9px] text-white/40 hidden sm:inline">
//             10 Months (1st Mar – 31st Dec 2025)
//           </span>
//         </div>
//         <motion.div
//           animate={{ rotate: open ? 180 : 0 }}
//           transition={{ duration: 0.2 }}
//         >
//           <ChevronDown size={13} className="text-white/40" />
//         </motion.div>
//       </button>

//       <AnimatePresence initial={false}>
//         {open && (
//           <motion.div
//             initial={{ height: 0, opacity: 0 }}
//             animate={{ height: "auto", opacity: 1 }}
//             exit={{ height: 0, opacity: 0 }}
//             transition={{ duration: 0.25 }}
//             className="overflow-hidden"
//           >
//             <div className="px-4 pb-3 grid grid-cols-2 gap-1">
//               {aopData.map((aop, i) => (
//                 <div
//                   key={i}
//                   className="flex justify-between items-center py-1.5 px-2 rounded-lg bg-white/5"
//                 >
//                   <span className="text-[10px] text-white/70">{aop.range}</span>
//                   <span className="text-[10px] font-bold text-emerald-400">
//                     {aop.payout}%
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

// /* ─── TERMS MODAL ─── */
// function TermsModal({ scheme, onClose }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
//       style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
//       onClick={onClose}
//     >
//       <motion.div
//         initial={{ y: 40, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         exit={{ y: 40, opacity: 0 }}
//         transition={{ type: "spring", damping: 28 }}
//         onClick={(e) => e.stopPropagation()}
//         className="bg-[#1C1C28] border border-white/10 rounded-t-2xl sm:rounded-xl w-full max-w-md max-h-[80vh] flex flex-col overflow-hidden"
//       >
//         <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
//           <div className="flex items-center gap-1.5">
//             <FileText size={13} className="text-[#FB923C]" />
//             <span className="font-bold text-white text-xs">
//               Terms & Conditions
//             </span>
//           </div>
//           <button
//             onClick={onClose}
//             className="p-1 rounded-full hover:bg-white/10 transition-colors"
//           >
//             <X size={14} className="text-white/60" />
//           </button>
//         </div>

//         <div className="overflow-y-auto flex-1 px-4 py-3 space-y-2.5 scrollbar-hide">
//           <p className="text-[10px] text-white/40 font-medium">
//             {scheme.programTitle} · {scheme.period}
//           </p>

//           {scheme.termsAndConditions?.map((t, i) => (
//             <div key={t.id || i} className="flex gap-2.5">
//               <div className="shrink-0 w-4 h-4 rounded-full bg-[#FB923C]/15 flex items-center justify-center mt-0.5">
//                 <span className="text-[8px] font-bold text-[#FB923C]">
//                   {i + 1}
//                 </span>
//               </div>
//               <p className="text-[11px] text-white/70 leading-relaxed">
//                 {t.condition}
//               </p>
//             </div>
//           ))}

//           {scheme.disclaimer && (
//             <div className="mt-3 p-2.5 rounded-lg bg-red-500/8 border border-red-500/20">
//               <p className="text-[9px] text-red-400 font-semibold mb-1">
//                 Disclaimer
//               </p>
//               <p className="text-[10px] text-white/50 leading-relaxed">
//                 {scheme.disclaimer}
//               </p>
//             </div>
//           )}
//           <p className="text-center text-[10px] text-white/25 pt-1">
//             {scheme.contactInfo?.website}
//           </p>
//         </div>
//       </motion.div>
//     </motion.div>
//   );
// }

// /* ─── PDF VIEWER MODAL ─── */
// function PdfModal({ pdfKey, quarter, year, onClose }) {
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(false);
//   const pdfPath = PDF_PATHS[pdfKey] || PDF_PATHS["Q1"];

//   const handleDownload = () => {
//     const a = document.createElement("a");
//     a.href = pdfPath;
//     a.download = `PS_Group_${pdfKey}_Incentive_Program.pdf`;
//     a.click();
//   };

//   const handleShare = async () => {
//     if (navigator.share) {
//       try {
//         await navigator.share({
//           title: `PS Group ${pdfKey} Incentive Program`,
//           url: window.location.href,
//         });
//       } catch {}
//     } else {
//       await navigator.clipboard.writeText(window.location.href);
//       alert("Link copied!");
//     }
//   };

//   return (

//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       className="fixed inset-0 z-50 flex flex-col"
//       style={{ background: "rgba(0,0,0,0.97)" }}
//     >
//       <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#1C1C28] shrink-0">
//         <button
//           onClick={onClose}
//           className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
//         >
//           <X size={16} className="text-white/70" />
//         </button>
//         <div className="text-center">
//           <p className="text-xs font-bold text-white">Scheme Details</p>
//           <p className="text-[10px] text-white/40">
//             {year} ·{" "}
//             {AVAILABLE_QUARTERS.find((q) => q.id === quarter)?.label || quarter}
//           </p>
//         </div>
//         <div className="flex gap-1">
//           <button
//             onClick={handleShare}
//             className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
//           >
//             <Share2 size={14} className="text-white/70" />
//           </button>
//           <button
//             onClick={handleDownload}
//             className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
//           >
//             <Download size={14} className="text-white/70" />
//           </button>
//         </div>
//       </div>

//       <div className="flex-1 relative bg-white">
//         {loading && !error && (
//           <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1C1C28] z-10 gap-3">
//             <motion.div
//               animate={{ rotate: 360 }}
//               transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
//               className="w-7 h-7 border-2 border-[#FB923C] border-t-transparent rounded-full"
//             />
//             <p className="text-white/50 text-xs">Loading PDF...</p>
//           </div>
//         )}
//         {error && (
//           <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1C1C28] z-10 gap-3">
//             <AlertCircle size={32} className="text-red-400" />
//             <p className="text-white/60 text-xs">Could not load PDF</p>
//             <button
//               onClick={handleDownload}
//               className="px-3 py-1.5 rounded-lg bg-[#FB923C] text-white text-xs font-semibold hover:bg-[#f97316] transition-colors flex items-center gap-1.5"
//             >
//               <Download size={12} /> Download Instead
//             </button>
//           </div>
//         )}
//         <iframe
//           src={pdfPath}
//           className="w-full h-full border-0"
//           onLoad={() => setLoading(false)}
//           onError={() => {
//             setLoading(false);
//             setError(true);
//           }}
//           title="Incentive Program PDF"
//         />
//       </div>
//     </motion.div>
//   );
// }

// /* ─── MAIN SCHEMES COMPONENT ─── */
// export default function Schemes() {
//   const { fiscalYear: defaultYear, quarter: defaultQuarter } =
//     getCurrentFiscalPeriod();
//   const [selectedYear, setSelectedYear] = useState(defaultYear);
//   const [selectedQuarter, setSelectedQuarter] = useState(defaultQuarter);
//   const [showTerms, setShowTerms] = useState(false);
//   const [showPdf, setShowPdf] = useState(false);

//   const schemeData = useMemo(() => {
//     // 🔧 FIX: Direct call without fallback to ensure Q1, Q2, Q3 load properly
//     const data = getSchemeData(selectedYear, selectedQuarter);
//     // Only use fallback if data is truly null
//     return data !== null ? data : getSchemeData("2025-26", "Q4");
//   }, [selectedYear, selectedQuarter]);

//   const isCurrentPeriod =
//     selectedYear === defaultYear && selectedQuarter === defaultQuarter;
//   const quarterLabel =
//     AVAILABLE_QUARTERS.find((q) => q.id === selectedQuarter)?.label ||
//     selectedQuarter;

//   return (
//     <>
//       <div className="h-full flex flex-col overflow-hidden">
//         {/* ── Top Controls ── */}
//         <div className="px-4 pt-3 pb-2 shrink-0 space-y-2">
//           <div className="flex gap-2">
//             <Dropdown
//               label="Fiscal Year"
//               value={selectedYear}
//               options={AVAILABLE_YEARS.map((y) => ({ id: y, label: y }))}
//               onSelect={setSelectedYear}
//               icon={Calendar}
//             />
//             <Dropdown
//               label="Quarter"
//               value={selectedQuarter}
//               options={AVAILABLE_QUARTERS}
//               onSelect={setSelectedQuarter}
//               icon={TrendingUp}
//             />
//           </div>

//           {/* Period Badge */}
//           <div className="flex items-center gap-1.5">
//             <div
//               className={`w-1.5 h-1.5 rounded-full shrink-0 ${
//                 isCurrentPeriod ? "bg-emerald-400" : "bg-[#FB923C]"
//               }`}
//             />
//             <span className="text-[10px] text-white/50 font-medium">
//               {isCurrentPeriod
//                 ? "Current Quarter"
//                 : `Viewing: ${selectedYear} · ${quarterLabel}`}
//             </span>
//           </div>
//         </div>

//         {/* ── Hero Banner ── */}
//         <div className="px-4 mb-2 shrink-0">
//           <div className="rounded-xl px-3 py-2.5 border border-white/8 bg-white/4">
//             <p className="text-[9px] font-black tracking-[0.2em] text-[#FB923C] uppercase mb-0.5">
//               {schemeData?.tagline || "ONWARD. TOGETHER. UPWARD."}
//             </p>
//             <p className="text-sm font-bold text-white leading-snug">
//               {schemeData?.programTitle || "Incentive Program"}
//             </p>
//             <p className="text-[10px] text-white/40 mt-0.5">
//               {schemeData?.period || ""}
//             </p>
//           </div>
//         </div>

//         {/* ── Scrollable Content ── */}
//         <div className="flex-1 overflow-y-auto scrollbar-hide px-4 pb-3">
//           {schemeData?.segments?.map((segment, i) => (
//             <SegmentCard
//               key={segment.id || i}
//               segment={segment}
//               defaultOpen={i === 0}
//             />
//           ))}

//           {schemeData?.annualOperatingPlan?.length > 0 && (
//             <AOPSection aopData={schemeData.annualOperatingPlan} />
//           )}

//           {/* Action Buttons */}
//           <div className="space-y-2 mt-1">
//             <button
//               onClick={() => setShowPdf(true)}
//               className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl border-2 border-[#FB923C] text-[#FB923C] font-bold text-xs hover:bg-[#FB923C]/10 transition-all active:scale-[0.98]"
//             >
//               <FileText size={13} />
//               View Full Terms & Details
//             </button>
//             <button
//               onClick={() => setShowTerms(true)}
//               className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl border border-white/10 text-white/40 text-[11px] font-medium hover:bg-white/5 hover:text-white/60 transition-all"
//             >
//               <Info size={11} />
//               Terms & Conditions
//             </button>
//           </div>

//           <div className="text-center mt-4 pb-1">
//             <p className="text-[10px] text-white/20">
//               PS Group · {schemeData?.contactInfo?.website || "www.psgroup.in"}
//             </p>
//           </div>
//         </div>
//       </div>

//       <AnimatePresence>
//         {showTerms && schemeData && (
//           <TermsModal
//             scheme={schemeData}
//             onClose={() => setShowTerms(false)}
//           />
//         )}
//       </AnimatePresence>

//       <AnimatePresence>
//         {showPdf && schemeData && (
//           <PdfModal
//             pdfKey={schemeData.pdfKey}
//             quarter={selectedQuarter}
//             year={selectedYear}
//             onClose={() => setShowPdf(false)}
//           />
//         )}
//       </AnimatePresence>
//     </>
//   );
// }