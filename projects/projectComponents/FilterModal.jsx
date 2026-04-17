import { useState } from "react";
import {
  X,
  SlidersHorizontal,
  Check,
  ArrowUpNarrowWide,
  MapPin,
  IndianRupee,
  Building2,
  LayoutGrid,
} from "lucide-react";
import {
  BUDGET_OPTIONS,
  STATUS_OPTIONS,
  LOCATION_OPTIONS,
  PROPERTY_TYPE_OPTIONS,
  SORT_OPTIONS,
} from "./Constants";
import { MultiSelectDropdown, SelectDropdown } from "./SelectDropdown";

const FilterModal = ({ onClose, onApply, initialFilters }) => {
  const [budget, setBudget] = useState(initialFilters?.budget ?? "All");
  const [status, setStatus] = useState(initialFilters?.status ?? "All");
  const [locations, setLocations] = useState(initialFilters?.locations ?? []);
  const [propertyType, setPropertyType] = useState(
    initialFilters?.propertyType ?? "All",
  );
  const [sortBy, setSortBy] = useState(initialFilters?.sortBy ?? "relevance");

  const handleApply = () => {
    onApply?.({ budget, status, locations, propertyType, sortBy });
    onClose();
  };

  const handleReset = () => {
    setBudget("All");
    setStatus("All");
    setLocations([]);
    setPropertyType("All");
    setSortBy("relevance");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4 rounded-t-2xl shrink-0"
          style={{
            background:
              "linear-gradient(135deg, #1e3a5f 0%, #2d5a8e 55%, #3b7dd8 100%)",
          }}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center">
              <SlidersHorizontal size={15} className="text-white" />
            </div>
            <div>
              <p className="text-white font-playfair font-bold text-sm">
                Filter & Sort
              </p>
              <p className="text-white/55 text-xs">
                Refine your property search
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white/20 rounded-lg transition"
          >
            <X size={16} className="text-white" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto scrollbar-hide px-5 py-5 flex flex-col gap-4">
          {/* Filters Card */}
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm flex flex-col gap-5">
            <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
              <SlidersHorizontal className="w-4 h-4 text-orange-500" />
              <span className="text-[10px] font-bold tracking-widest uppercase text-orange-500">
                Filters
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <SelectDropdown
                icon={IndianRupee}
                label="Budget"
                value={budget}
                options={BUDGET_OPTIONS}
                onChange={setBudget}
                colorClass="bg-emerald-50 text-emerald-600"
              />
              <SelectDropdown
                icon={Building2}
                label="Property Type"
                value={propertyType}
                options={PROPERTY_TYPE_OPTIONS}
                onChange={setPropertyType}
                colorClass="bg-orange-50 text-orange-600"
              />
            </div>

            <SelectDropdown
              icon={LayoutGrid}
              label="Project Status"
              value={status}
              options={STATUS_OPTIONS}
              onChange={setStatus}
              colorClass="bg-blue-50 text-blue-600"
            />

            <MultiSelectDropdown
              icon={MapPin}
              label="Location"
              selected={locations}
              options={LOCATION_OPTIONS}
              onChange={setLocations}
              colorClass="bg-violet-50 text-violet-600"
            />
          </div>

          {/* Sort Card */}
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center gap-2 pb-3 border-b border-gray-100 mb-4">
              <ArrowUpNarrowWide className="w-4 h-4 text-orange-500" />
              <span className="text-[10px] font-bold tracking-widest uppercase text-orange-500">
                Sort By
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {SORT_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const isActive = sortBy === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setSortBy(opt.value)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2
                      transition-all duration-150
                      ${
                        isActive
                          ? "bg-blue-50 border-[#1e3a5f]"
                          : "bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                      }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0
                      ${isActive ? "bg-blue-100" : "bg-gray-100"}`}
                    >
                      <Icon
                        size={14}
                        className={
                          isActive ? "text-[#1e3a5f]" : "text-gray-400"
                        }
                      />
                    </div>
                    <span
                      className={`flex-1 text-sm font-semibold text-left
                      ${isActive ? "text-[#1e3a5f]" : "text-gray-600"}`}
                    >
                      {opt.label}
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center
                      justify-center shrink-0
                      ${isActive ? "border-[#1e3a5f]" : "border-gray-300"}`}
                    >
                      {isActive && (
                        <div className="w-2.5 h-2.5 rounded-full bg-[#1e3a5f]" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-gray-100 bg-gray-50 rounded-b-2xl flex gap-2 shrink-0">
          <button
            type="button"
            onClick={handleReset}
            className="w-1/2 px-5 py-2.5 text-xs font-semibold text-gray-500
              border border-gray-200 rounded-xl hover:bg-gray-100 transition-colors"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="w-1/2 py-2.5 text-xs font-semibold text-white rounded-xl
              flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
            style={{
              background: "linear-gradient(135deg, #1e3a5f 0%, #3b7dd8 100%)",
            }}
          >
            <Check size={12} /> Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;
