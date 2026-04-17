import { ArrowRight, Pencil } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ModuleModal from "./ModuleModal";

const ModuleCard = ({ mod, Icon }) => {
  const navigate = useNavigate();
  const [openModal, setOpenModal] = useState(false);
  return (
    <>
      <div
        key={mod.id}
        onClick={() => {
          if (mod.route) {
            navigate(mod.route);
          } else if (mod.modal) {
            setOpenModal(true);
          }
        }}
        className={`bg-white border border-gray-200 rounded-2xl p-4
  shadow hover:shadow-md transition-all duration-200
  flex flex-col gap-3 group
  ${!mod.route && !mod.modal ? "cursor-not-allowed opacity-80" : "cursor-pointer hover:border-gray-300"}`}
      >
        {/* Icon */}
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${mod.iconBg}`}
        >
          <Icon size={20} className={mod.iconColor} />
        </div>

        {/* Name + Description */}
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-800 leading-snug mb-1">
            {mod.name}
          </p>
          <p className="text-xs text-gray-400 leading-relaxed">
            {mod.description}
          </p>
        </div>

        {/* Arrow + Admin Edit */}
        <div className="flex justify-between items-center">
          <div className="text-xs text-gray-400">{mod.totalFile} files</div>
          <div className="flex items-center gap-2">
            {/* Admin Edit button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/faqs/${mod.id}/edit`);
              }}
              className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 px-2 py-1 text-[10px] font-bold text-bluetheme border border-blue-200 bg-blue-50 rounded-lg hover:bg-blue-100"
            >
              <Pencil size={10} /> Edit
            </button>
            <div
              className="w-7 h-7 rounded-full border border-gray-200
                          flex items-center justify-center
                          group-hover:bg-bluetheme group-hover:border-bluetheme
                          transition-colors"
            >
              <ArrowRight size={12} className="text-gray-400 group-hover:text-white" />
            </div>
          </div>
        </div>
      </div>
      {openModal && (
        <ModuleModal
          mod={mod}
          Icon={Icon}
          pdfs={mod.pdfs || []}
          onClose={() => setOpenModal(false)}
        />
      )}
    </>
  );
};
export default ModuleCard;
