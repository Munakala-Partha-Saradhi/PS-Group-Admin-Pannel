import React, { useState, useEffect } from "react";
import {
  LayoutGrid,
  Home,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Share2,
} from "lucide-react";

const ProjectSiteUnitPlans = ({ sitePlan = [], unitPlans = [] }) => {
  const site = [...sitePlan].sort((a, b) => a.sort_order - b.sort_order);
  const units = [...unitPlans].sort((a, b) => a.sort_order - b.sort_order);

  const [siteIndex, setSiteIndex] = useState(0);
  const [unitIndex, setUnitIndex] = useState(0);

  /* ================= AUTO CAROUSEL ================= */

  useEffect(() => {
    if (site.length <= 1) return;

    const interval = setInterval(() => {
      setSiteIndex((prev) => (prev + 1) % site.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [site.length]);

  useEffect(() => {
    if (units.length <= 1) return;

    const interval = setInterval(() => {
      setUnitIndex((prev) => (prev + 1) % units.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [units.length]);

  /* ===== ADD THIS BLOCK ===== */

  useEffect(() => {
    if (site.length <= 1) return;

    const autoSlide = setInterval(() => {
      next("site");
    }, 4000);

    return () => clearInterval(autoSlide);
  }, [siteIndex, site.length]);

  useEffect(() => {
    if (units.length <= 1) return;

    const autoSlide = setInterval(() => {
      next("unit");
    }, 4000);

    return () => clearInterval(autoSlide);
  }, [unitIndex, units.length]);
  /* ================= VIEWER STATES ================= */

  const [viewerVisible, setViewerVisible] = useState(false);
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [scale, setScale] = useState(1);
  const [rotation, setRotation] = useState(0);

  const [isShareMode, setIsShareMode] = useState(false);
  const [selectedImages, setSelectedImages] = useState([]);

  /* ================= SLIDER ================= */

  const next = (type) => {
    if (type === "site") {
      setSiteIndex((prev) => (prev + 1) % site.length);
    } else {
      setUnitIndex((prev) => (prev + 1) % units.length);
    }
  };

  const prev = (type) => {
    if (type === "site") {
      setSiteIndex((prev) => (prev - 1 + site.length) % site.length);
    } else {
      setUnitIndex((prev) => (prev - 1 + units.length) % units.length);
    }
  };

  /* ================= OPEN VIEWER ================= */

  const openViewer = (imgs, index = 0) => {
    setImages(imgs);
    setCurrentIndex(index);
    setViewerVisible(true);
    setScale(1);
    setRotation(0);
    setIsShareMode(false);

    setSelectedImages([imgs[index]?.url]);
  };

  /* ================= VIEWER CONTROLS ================= */

  const handleNext = () =>
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  const handlePrev = () =>
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  const handleZoomIn = () => setScale((prev) => prev + 0.2);

  const handleZoomOut = () => setScale((prev) => (prev > 1 ? prev - 0.2 : 1));

  const handleRotate = () => setRotation((prev) => prev + 90);

  const toggleImageSelection = (url) => {
    setSelectedImages((prev) =>
      prev.includes(url) ? prev.filter((img) => img !== url) : [...prev, url],
    );
  };

  const selectAllImages = () => {
    if (selectedImages.length === images.length) {
      setSelectedImages([]);
    } else {
      setSelectedImages(images.map((img) => img.url));
    }
  };

  const shareSelectedImages = async () => {
    if (selectedImages.length === 0) {
      alert("Please select images to share");
      return;
    }

    const shareText = selectedImages.join("\n");

    try {
      if (navigator.share) {
        await navigator.share({
          title: "Plans",
          text: "Check these plans",
          url: shareText,
        });
      } else {
        await navigator.clipboard.writeText(shareText);
        alert("Selected image links copied to clipboard");
      }
    } catch (error) {
      console.error("Sharing failed", error);
    }
  };

  return (
    <div className="px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 mt-10 items-start">
      {/* ================= SITE LAYOUT ================= */}

      {site.length > 0 && (
        <div className="">
          <div className="flex items-center justify-between mb-3 ">
            <div className="flex items-center gap-2">
              <LayoutGrid className="text-purple-400 w-4 h-4" />
              <h2 className="text-mb font-semibold text-primary">
                Site Layout
              </h2>
            </div>

            <span className="text-sm text-gray-500">
              {siteIndex + 1} / {site.length}
            </span>
          </div>

          <div className="relative shadow-md shadow-blue-100 rounded-2xl p-2.5 sm:p-4 border border-gray-100 bg-white">
            <span className="absolute top-2 left-2 text-[10px] bg-black text-white px-2 py-0.5 rounded-full">
              MASTER PLAN
            </span>
            <img
              src={site[siteIndex].url}
              onClick={() => openViewer(site, siteIndex)}
              className="rounded-lg w-full object-contain cursor-pointer max-h-55"
            />
            {/* {site.length > 1 && (
              <div className="flex items-center justify-center gap-1.5 mt-2">
                {site.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSiteIndex(i)}
                    className={`transition-all duration-300 rounded-full ${
                      i === siteIndex
                        ? "w-4 h-1.5 bg-blue-600"
                        : "w-1.5 h-1.5 bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            )} */}
            {/* DOTS SPACE RESERVED */}
            <div className="flex items-center justify-center gap-1.5 mt-2 h-4">
              {site.length > 1 &&
                site.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSiteIndex(i)}
                    className={`transition-all duration-300 rounded-full ${
                      i === siteIndex
                        ? "w-4 h-1.5 bg-blue-600"
                        : "w-1.5 h-1.5 bg-gray-300"
                    }`}
                  />
                ))}
            </div>
            {site.length > 1 && (
              <>
                <button
                  onClick={() => prev("site")}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 p-1 rounded-full"
                >
                  <ChevronLeft size={18} color="white" />
                </button>

                <button
                  onClick={() => next("site")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 p-1 rounded-full"
                >
                  <ChevronRight size={18} color="white" />
                </button>
              </>
            )}

            <div className="mt-3">
              <h3 className="text-sm font-semibold text-gray-800">
                {site[siteIndex].label}
              </h3>
              <p className="mt-1 text-xs text-gray-500">Tap to view & Share</p>
            </div>
          </div>
        </div>
      )}

      {/* ===== DIVIDER BETWEEN SECTIONS ===== */}

      {/* {site.length > 0 && units.length > 0 && (
        <div className="border-b border-gray-200 my-8"></div>
      )} */}

      {/* ================= UNIT PLANS ================= */}

      {units.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3 ">
            <div className="flex items-center gap-2">
              <Home className="text-purple-400 w-4 h-4" />
              <h2 className="text-mb font-semibold text-primary">Unit Plans</h2>
            </div>

            <span className="text-sm text-gray-500">
              {unitIndex + 1} / {units.length}
            </span>
          </div>

          <div className="relative shadow-md shadow-blue-100 rounded-2xl p-2.5 sm:p-4 border border-gray-100 bg-white">
            <span className="absolute top-2 left-2 text-[10px] bg-black text-white px-2 py-0.5 rounded-full">
              UNIT LAYOUT
            </span>

            <img
              src={units[unitIndex].url}
              onClick={() => openViewer(units, unitIndex)}
              className="rounded-lg w-full object-contain cursor-pointer max-h-55"
            />
            {/* {units.length > 1 && (
              <div className="flex items-center justify-center gap-1.5 mt-2">
                {units.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setUnitIndex(i)}
                    className={`transition-all duration-300 rounded-full ${
                      i === unitIndex
                        ? "w-4 h-1.5 bg-blue-600"
                        : "w-1.5 h-1.5 bg-gray-300"
                    }`}
                  />
                ))}
              </div>
            )} */}

            {/* DOTS SPACE RESERVED */}
            <div className="flex items-center justify-center gap-1.5 mt-2 h-4">
              {units.length > 1 &&
                units.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setUnitIndex(i)}
                    className={`transition-all duration-300 rounded-full ${
                      i === unitIndex
                        ? "w-4 h-1.5 bg-blue-600"
                        : "w-1.5 h-1.5 bg-gray-300"
                    }`}
                  />
                ))}
            </div>

            {units.length > 1 && (
              <>
                <button
                  onClick={() => prev("unit")}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 p-1 rounded-full"
                >
                  <ChevronLeft size={18} color="white" />
                </button>

                <button
                  onClick={() => next("unit")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 p-1 rounded-full"
                >
                  <ChevronRight size={18} color="white" />
                </button>
              </>
            )}

            <div className="mt-3">
              <h3 className="text-sm font-semibold text-gray-800">
                {units[unitIndex].label}
              </h3>
              <p className="mt-1 text-xs text-gray-500">Tap to view & Share</p>
            </div>
          </div>
        </div>
      )}

      {/* ================= FULL VIEWER ================= */}

      {viewerVisible && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
          <button
            onClick={() => setViewerVisible(false)}
            className="absolute top-6 right-6 text-white"
          >
            <X size={28} />
          </button>

          {!isShareMode && (
            <>
              {images.length > 1 && (
                <button
                  onClick={handlePrev}
                  className="absolute left-6 text-white text-4xl"
                >
                  ‹
                </button>
              )}

              <div className="relative w-[80%] h-[80%] flex items-center justify-center overflow-hidden">
                <img
                  src={images[currentIndex]?.url}
                  className="max-h-full max-w-full transition-transform duration-300"
                  style={{
                    transform: `scale(${scale}) rotate(${rotation}deg)`,
                  }}
                />
              </div>

              {images.length > 1 && (
                <button
                  onClick={handleNext}
                  className="absolute right-6 text-white text-4xl"
                >
                  ›
                </button>
              )}

              <div className="absolute bottom-10 flex gap-6">
                <button
                  onClick={handleZoomIn}
                  className="bg-blue-800 p-3 rounded-full text-white"
                >
                  <ZoomIn size={20} />
                </button>

                <button
                  onClick={handleRotate}
                  className="bg-blue-800 p-3 rounded-full text-white"
                >
                  <RotateCw size={20} />
                </button>

                <button
                  onClick={handleZoomOut}
                  className="bg-blue-800 p-3 rounded-full text-white"
                >
                  <ZoomOut size={20} />
                </button>

                <button
                  onClick={() => setIsShareMode(true)}
                  className="bg-blue-800 p-3 rounded-full text-white"
                >
                  <Share2 size={20} />
                </button>
              </div>

              {images.length > 1 && (
                <div className="absolute top-6 left-6 text-white text-sm">
                  {currentIndex + 1} / {images.length}
                </div>
              )}
            </>
          )}

          {/* ================= SHARE MODE ================= */}

          {/* ================= SHARE MODE ================= */}

          {isShareMode && (
            <div className="w-[85%] max-w-5xl mx-auto">
              <h2 className="text-white text-center text-xl mb-6 font-semibold ">
                Select Plans to Share
              </h2>

              <div
                className={`grid justify-center
      ${
        images.length === 1
          ? "grid-cols-1 max-w-sm mx-auto gap-6"
          : images.length === 2
            ? "grid-cols-2 max-w-xl mx-auto gap-6"
            : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
      }`}
              >
                {images.map((img, i) => {
                  const isSelected = selectedImages.includes(img.url);

                  return (
                    <div
                      key={i}
                      onClick={() => toggleImageSelection(img.url)}
                      className={`relative rounded-xl overflow-hidden cursor-pointer border-4 transition-all duration-200
            ${isSelected ? "border-blue-800" : "border-transparent"}`}
                    >
                      <img
                        src={img.url}
                        className="w-full h-48 object-contain bg-white"
                      />

                      {/* CHECKMARK */}
                      <div className="absolute top-3 right-3">
                        <div
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center
                ${isSelected ? "bg-blue-800 border-blue-500" : "border-white"}`}
                        >
                          {isSelected && (
                            <span className="text-white text-sm font-bold">
                              ✓
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* BUTTONS */}
              <div className="flex justify-center mt-10 gap-4">
                <button
                  onClick={selectAllImages}
                  //   className="bg-gray-700 text-white px-5 py-2 rounded-lg"
                  className="
            cursor-pointer
               flex items-center gap-2 lg:gap-3
              bg-blue-800
              text-white px-4 lg:px-6 py-2 lg:py-2.5 rounded-2xl
              shadow-xl transition
            "
                >
                  {selectedImages.length === images.length
                    ? "Deselect All"
                    : "Select All"}
                </button>

                <button
                  onClick={shareSelectedImages}
                  //   className="bg-blue-600 text-white px-6 py-2 rounded-lg"
                  className="
            cursor-pointer
               flex items-center gap-2 lg:gap-3
              bg-blue-800
              text-white px-4 lg:px-6 py-2 lg:py-2.5 rounded-2xl
              shadow-xl transition
            "
                >
                  Share {selectedImages.length} Selected
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ProjectSiteUnitPlans;
