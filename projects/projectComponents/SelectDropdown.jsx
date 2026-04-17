import { useState, useRef } from "react";
import { ChevronDown, Check, X } from "lucide-react";
import { useClickOutside } from "../../../../hooks/helperHooks";

export const SelectDropdown = ({
  icon: Icon,
  label,
  value,
  options,
  onChange,
  colorClass,
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false));

  return (
    <div className="flex flex-col gap-1.5" ref={ref}>
      <label className="text-[10px] font-bold tracking-widest uppercase text-gray-400">
        {label}
      </label>
      <div className="relative">
        <div
          className={`h-9 w-9 absolute left-3 top-1/2 -translate-y-1/2 rounded-lg
          flex items-center justify-center shrink-0 ${colorClass}`}
        >
          <Icon size={14} />
        </div>
        <input
          readOnly
          value={value}
          placeholder={`Select ${label}`}
          onClick={() => setOpen((p) => !p)}
          className="w-full pl-14 pr-9 py-3 bg-gray-50 border border-gray-200
            rounded-xl text-sm font-medium text-gray-800 placeholder-gray-400
            cursor-pointer outline-none focus:ring-2 focus:ring-[#1e3a5f]/20
            focus:border-[#1e3a5f] transition-all"
        />
        <ChevronDown
          size={15}
          className={`absolute right-3 top-1/2 -translate-y-1/2 text-gray-400
            pointer-events-none transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
        {open && (
          <div
            className="absolute z-50 mt-1 w-full bg-white border border-gray-200
            rounded-xl shadow-xl overflow-hidden"
          >
            {options.map((opt) => {
              const isSelected = value === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors
                    border-b border-gray-50 last:border-0
                    ${
                      isSelected
                        ? "bg-[#1e3a5f]/5 text-[#1e3a5f] font-semibold"
                        : "text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                    }`}
                >
                  {opt}
                  {isSelected && (
                    <span className="ml-2 text-[10px] text-[#1e3a5f] font-bold">
                      ✓
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export const MultiSelectDropdown = ({
  icon: Icon,
  label,
  selected,
  options,
  onChange,
  colorClass,
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false));

  const toggle = (opt) => {
    if (selected.includes(opt)) onChange(selected.filter((s) => s !== opt));
    else onChange([...selected, opt]);
  };

  return (
    <div className="flex flex-col gap-1.5" ref={ref}>
      <label className="text-[10px] font-bold tracking-widest uppercase text-gray-400">
        {label}
      </label>
      <div className="relative">
        <div
          onClick={() => setOpen((p) => !p)}
          className={`w-full min-h-11.5 pl-14 pr-9 py-2 bg-gray-50 border
            rounded-xl cursor-pointer transition-all flex flex-wrap items-center gap-1.5
            ${
              open
                ? "border-[#1e3a5f] ring-2 ring-[#1e3a5f]/20"
                : "border-gray-200 hover:border-gray-300"
            }`}
        >
          <div
            className={`h-9 w-9 absolute left-3 top-1/2 -translate-y-1/2 rounded-lg
            flex items-center justify-center shrink-0 ${colorClass}`}
          >
            <Icon size={14} />
          </div>
          {selected.length === 0 ? (
            <span className="text-sm text-gray-400 font-medium">
              Select {label}
            </span>
          ) : (
            selected.map((loc) => (
              <span
                key={loc}
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 bg-[#1e3a5f]/8 border
                  border-[#1e3a5f]/20 text-[#1e3a5f] text-[10px] font-semibold
                  px-2 py-0.5 rounded-lg"
              >
                {loc}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(loc);
                  }}
                  className="text-[#1e3a5f]/50 hover:text-[#1e3a5f] ml-0.5"
                >
                  <X size={10} />
                </button>
              </span>
            ))
          )}
        </div>
        <ChevronDown
          size={15}
          className={`absolute right-3 top-4 text-gray-400 pointer-events-none
            transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
        {open && (
          <div
            className="absolute z-50 mt-1 w-full bg-white border border-gray-200
            rounded-xl shadow-xl overflow-hidden"
          >
            {options.map((opt) => {
              const isSelected = selected.includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggle(opt)}
                  className={`w-full flex items-center justify-between px-4 py-2.5
                    text-sm transition-colors border-b border-gray-50 last:border-0
                    ${
                      isSelected
                        ? "bg-[#1e3a5f]/5 text-[#1e3a5f] font-semibold"
                        : "text-gray-700 hover:bg-blue-50 hover:text-blue-700"
                    }`}
                >
                  {opt}
                  {isSelected && (
                    <div className="w-4 h-4 rounded bg-[#1e3a5f] flex items-center justify-center shrink-0">
                      <Check size={10} className="text-white" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
