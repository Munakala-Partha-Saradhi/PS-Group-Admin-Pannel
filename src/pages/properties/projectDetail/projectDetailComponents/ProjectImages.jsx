import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Share2 } from "lucide-react";
import ViewImageModal from "../../../../components/ViewImageModal";

const STATUS_CONFIG = {
  "under construction": {
    label: "Under Construction",
    class: "bg-amber-500/90 text-white",
  },
  "ready to move": {
    label: "Ready to Move",
    class: "bg-green-500/90 text-white",
  },
  "ready to live": {
    label: "Ready to Live",
    class: "bg-blue-500/90 text-white",
  },
};

const ProjectStatusBadge = ({ status }) => {
  if (!status) return null;
  const config = STATUS_CONFIG[status.toLowerCase()] ?? {
    label: status,
    class: "bg-gray-500/90 text-white",
  };

  return (
    <span
      className={`text-[10px] font-bold uppercase tracking-wider
      px-2.5 py-1 rounded-full ${config.class}`}
    >
      {config.label}
    </span>
  );
};

const ProjectImages = ({
  images = [],
  projectName,
  reraId,
  flyerLink,
  projectStatus,
}) => {
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  console.log(
    "🚀 ~ file: ProjectImages.jsx:6 ~ ProjectImages ~ images:",
    images,
  );

  useEffect(() => {
    if (!images.length) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 2000);

    return () => clearInterval(interval);
  }, [images.length]);
  const handleShare = async (e) => {
    e.stopPropagation();

    if (!flyerLink) return;

    try {
      if (navigator.share) {
        await navigator.share({
          title: projectName,
          text: `${projectName} Brochure`,
          url: flyerLink,
        });
      } else {
        window.open(flyerLink, "_blank");
      }
    } catch (error) {
      console.error("Sharing failed", error);
    }
  };

  return (
    <>
      <div className="px-3">
        <div
          className="relative h-64 lg:h-75 xl:h-85 overflow-hidden rounded-xl"
          onClick={() => {
            if (images.length > 0) setOpen(true);
          }}
        >
          {/* IMAGE */}
          <img
            src={images[current]?.url}
            alt="Property"
            className="w-full h-full object-fill transition-all duration-500"
          />

          {/* OVERLAY */}
          <div
            className={`absolute inset-0 bg-black/5 ${
              images.length > 0 ? "cursor-pointer" : "cursor-default"
            }`}
          />

          {/* LEFT ARROW */}
          {images.length > 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                current !== 0 && setCurrent(current - 1);
              }}
              className={`absolute left-3 top-1/2 -translate-y-1/2 text-bluetheme
                ${current !== 0 ? "bg-white" : "bg-white/70"}
                p-2 rounded-full
                shadow-md transition`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {/* RIGHT ARROW */}
          {images.length > 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                images.length - 1 !== current && setCurrent(current + 1);
              }}
              className={`absolute right-3 top-1/2 -translate-y-1/2 text-bluetheme
                ${images.length - 1 !== current ? "bg-white" : "bg-white/70"}
                p-2 rounded-full
                shadow-md transition`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          {/* TEXT CONTENT */}
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end text-white">
            <div>
              <h1 className="text-2xl font-semibold">{projectName}</h1>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <ProjectStatusBadge status={projectStatus} />
                <p className="text-sm text-white/80">RERA ID : {reraId}</p>
              </div>
            </div>
            <div>
              {images[current]?.label && (
                <span
                  className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider
      bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full mb-2"
                >
                  <span className="w-1.5 h-1.5 bg-white rounded-full inline-block"></span>
                  {images[current].label}
                </span>
              )}
            </div>
          </div>

          {/* IMAGE COUNT */}
          {/* {images.length > 0 && (
            <div className="absolute top-3 right-5 flex gap-2 items-center text-white">
              <span className="text-xs bg-black/50 px-2 py-1 rounded-full">
                {current + 1} / {images.length}
              </span>
              <Share2 className="w-4 h-4 mt-0.5" />
            </div>
          )} */}
          {/* IMAGE COUNT */}
          {images.length > 0 && (
            <div className="absolute top-3 right-5 flex gap-2 items-center text-white">
              <span className="text-xs bg-black/50 px-2 py-1 rounded-full">
                {current + 1} / {images.length}
              </span>

              <Share2
                className="w-4 h-4 mt-0.5 cursor-pointer"
                onClick={(e) => handleShare(e)}
              />
            </div>
          )}
        </div>
      </div>

      {open && images.length > 0 && (
        <ViewImageModal
          images={images}
          seletedImageIndex={current}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
};

export default ProjectImages;
