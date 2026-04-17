import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, ChevronUp, Search } from "lucide-react";

const CustomSelect = ({
  list = [],
  onSelect,
  style = "",
  placeholder = "Select",
  selectedItem,
  setSelectedItem,
  onAddNew,
  searchKey = "fullName",

  /* NEW PROPS */
  disabled = false,
  selectable = true,
  enableAddNew = false,
  addNewLabel = "item",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Safe filter
  const filteredList = list.filter((item) =>
    item?.[searchKey]?.toString().toLowerCase().includes(search.toLowerCase())
  );

  // ➕ Add New only if enabled via props
  const showAddNew =
    enableAddNew && onAddNew && search && filteredList.length === 0;

  const handleSelect = (item) => {
    if (!selectable || disabled) return;

    setSelectedItem(item);
    onSelect?.(item);
    setIsOpen(false);
    setSearch("");
  };

  return (
    <div ref={ref} className="relative w-full">
      {/* SELECT FIELD */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setIsOpen((prev) => !prev)}
        className={`
          ${style}
          ${disabled ? "bg-gray-100 cursor-not-allowed opacity-70" : ""}
        `}
      >
        <span className="text-sm text-gray-700 truncate">
          {selectedItem ? selectedItem?.[searchKey] : placeholder}
        </span>

        {!disabled &&
          (isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />)}
      </button>

      {/* DROPDOWN */}
      {isOpen && !disabled && (
        <div className="absolute z-50 mt-0.5 w-full bg-white border border-gray-300 rounded-lg shadow-lg">
          {/* SEARCH */}
          <div className="flex items-center gap-2 p-2 border-b border-gray-300">
            <Search size={16} className="text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="w-full text-sm outline-none"
            />
          </div>

          {/* OPTIONS */}
          <ul className="max-h-56 overflow-y-auto">
            {filteredList.length ? (
              filteredList.map((item, index) => (
                <li
                  key={index}
                  onClick={() => handleSelect(item)}
                  className={`
                    px-4 py-2.5
                    ${
                      selectable
                        ? "cursor-pointer hover:bg-blue-50"
                        : "cursor-not-allowed opacity-60"
                    }
                    ${
                      index !== filteredList.length - 1
                        ? "border-b border-gray-200"
                        : ""
                    }
                  `}
                >
                  <p className="text-sm font-medium text-gray-700">
                    {item?.[searchKey]}
                  </p>
                </li>
              ))
            ) : showAddNew ? (
              <li
                onClick={() => {
                  onAddNew(search);
                  setIsOpen(false);
                  setSearch("");
                }}
                className="px-4 py-3 text-sm cursor-pointer text-blue-600 hover:bg-blue-50 font-medium"
              >
                ➕ Add "{search}" as new {addNewLabel}
              </li>
            ) : (
              <li className="px-4 py-3 text-sm text-gray-400">
                No results found
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CustomSelect;
