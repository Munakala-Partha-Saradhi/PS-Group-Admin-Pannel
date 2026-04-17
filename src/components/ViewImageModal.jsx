import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const ViewImageModal = ({ images, seletedImageIndex, onClose }) => {
  console.log(images);
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    setCurrent(seletedImageIndex);
  }, []);
  return (
    <div className="fixed inset-0 h-screen z-90 bg-black/60 flex flex-col">
      {/* CLOSE BUTTON */}
      <button
        onClick={onClose}
        className="
    absolute top-0 right-0
    bg-white px-4 py-3
    rounded-bl-4xl
    text-bluetheme shadow
    z-95
  "
      >
        <X className="w-5 h-5" />
      </button>

      {/* IMAGE CENTER AREA */}
      <div className=" flex-1 flex items-center justify-center px-4">
        <div
          className="relative max-h-[60vh] sm:max-h-[65vh] md:max-h-[70vh] lg:max-h-[75vh]
            max-w-[95vw] sm:max-w-[90vw] md:max-w-[85vw]"
        >
          <img
            src={images[current]?.url}
            alt="Property Preview"
            className="
            object-contain
            rounded-xl
            transition-all duration-300
          "
          />
          <div className="absolute bottom-0 py-3 w-full bg-black/40 text-white rounded-b-xl  text-center">
            {images[current]?.label}
          </div>
        </div>
      </div>

      {/* STICKY BOTTOM CONTROLS */}
      <div
        className="
          fixed bottom-0 left-0 right-0
          h-20
        
         
          flex items-center justify-center
          z-94
        "
      >
        <div className="flex items-center gap-8">
          {/* LEFT ARROW */}
          <button
            onClick={() => current > 0 && setCurrent(current - 1)}
            disabled={current === 0}
            className={`
              p-3 rounded-full shadow transition
              ${
                current === 0
                  ? "bg-white/40 cursor-not-allowed"
                  : "bg-white hover:scale-105"
              }
              text-bluetheme
            `}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* COUNTER */}
          <span className="text-white text-sm font-medium tracking-wide">
            {current + 1} / {images.length}
          </span>

          {/* RIGHT ARROW */}
          <button
            onClick={() =>
              current < images.length - 1 && setCurrent(current + 1)
            }
            disabled={current === images.length - 1}
            className={`
              p-3 rounded-full shadow transition
              ${
                current === images.length - 1
                  ? "bg-white/40 cursor-not-allowed"
                  : "bg-white hover:scale-105"
              }
              text-bluetheme
            `}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewImageModal;
