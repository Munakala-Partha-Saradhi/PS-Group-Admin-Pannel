import { X } from "lucide-react";

const AmenitieModel = ({ amenite, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-3 sm:px-6">
      <div className="w-full max-w-xl max-h-[90vh] flex flex-col rounded-2xl bg-white text-white shadow-xl overflow-hidden">
        {/* HEADER */}
        <div className="flex items-center justify-between px-4 sm:px-6 pt-6 pb-4 sm:pb-6 border-b border-white/10 shrink-0 font-playfair font-bold">
          <div className="flex items-center gap-2 text-sm sm:text-base md:text-lg font-semibold text-gray-800">
            ⭐ <span>{amenite?.Category}</span>
          </div>

          <button
            className="text-primary transition cursor-pointer"
            onClick={onClose}
          >
            <X className="w-4 sm:w-5 h-4 sm:h-5" />
          </button>
        </div>
        <ul className="flex flex-col gap-2 overflow-y-auto ml-1 px-8 sm:px-10.5 pb-6 text-xs font-mori sm:text-sm list-disc list-outside marker:text-bluetheme text-gray-500">
          {amenite?.items?.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};
export default AmenitieModel;
