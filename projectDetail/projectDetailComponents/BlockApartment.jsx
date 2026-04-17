import React, { useState } from "react";
import { X, ZoomIn, ZoomOut, RotateCw, Share2 } from "lucide-react";

const BlockApartment = ({ apartment = [] }) => {
  const [selectedApartment, setSelectedApartment] = useState(null);
  const [viewerVisible, setViewerVisible] = useState(false);
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scale, setScale] = useState(1);
  const [rotation, setRotation] = useState(0);

  const [isShareMode, setIsShareMode] = useState(false);
  const [selectedImages, setSelectedImages] = useState([]);

  const openUnitImages = (unit) => {
    if (!unit?.configuration_images?.length) return;

    setImages(unit.configuration_images);
    setSelectedApartment(unit.configuration);
    setViewerVisible(true);
    setScale(1);
    setRotation(0);
    setCurrentIndex(0);
    setIsShareMode(false);

    // ✅ First image pre-selected
    setSelectedImages([unit.configuration_images[0]?.url]);
  };

  const handleZoomIn = () => setScale((prev) => prev + 0.2);

  const handleZoomOut = () => setScale((prev) => (prev > 1 ? prev - 0.2 : 1));

  const handleRotate = () => setRotation((prev) => prev + 90);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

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
          title: "Unit Plans",
          text: "Check these unit plans",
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
    <div className="py-8 border-b border-b-gray-200">
      <div className="flex justify-between items-center mb-5">
        <h4 className="text-sm font-playfair font-bold text-primary">
          {" "}
          Block Apartment{" "}
        </h4>
      </div>

      {/* Apartment Cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-flow-col lg:auto-cols-[150px] lg:grid-cols-none">
        {apartment.map((item, i) => {
          const isActive = selectedApartment === item.configuration;

          return (
            <div
              key={i}
              onClick={() => openUnitImages(item)}
              className={`cursor-pointer bg-gray-50 border rounded-lg py-4 text-center text-sm transition
              ${
                isActive
                  ? "bg-white border-primary shadow-md"
                  : "border-gray-300"
              }`}
            >
              <div className="font-semibold mb-1">{item.configuration}</div>

              <div className="text-xs font-mori text-gray-600">
                {item.price_range?.replace(/(^|\s)rs\.?\s*/gi, "").trim()}
              </div>
            </div>
          );
        })}
      </div>

      {/* ================= MODAL ================= */}

      {viewerVisible && (
        <div className="fixed inset-0 bg-black/80 bg-opacity-90 z-50 flex items-center justify-center">
          {/* CLOSE */}
          <button
            onClick={() => setViewerVisible(false)}
            className="absolute top-6 right-6 text-white cursor-pointer"
          >
            <X size={28} />
          </button>

          {/* ================= NORMAL VIEW MODE ================= */}

          {!isShareMode && (
            <>
              {images.length > 1 && (
                <button
                  onClick={handlePrev}
                  className="absolute left-6 text-white text-4xl cursor-pointer"
                >
                  ‹
                </button>
              )}

              {/* IMAGE */}
              <div className="relative w-[80%] h-[80%] flex items-center justify-center overflow-hidden ">
                <img
                  src={images[currentIndex]?.url}
                  alt="Unit Plan"
                  className="max-h-full max-w-full transition-transform duration-300 "
                  style={{
                    transform: `scale(${scale}) rotate(${rotation}deg)`,
                  }}
                />
              </div>

              {images.length > 1 && (
                <button
                  onClick={handleNext}
                  className="absolute right-6 text-white text-4xl cursor-pointer"
                >
                  ›
                </button>
              )}

              {/* CONTROLS */}
              <div className="absolute bottom-10 flex gap-6 ">
                <button
                  onClick={handleZoomIn}
                  className="bg-blue-800 p-3 rounded-full text-white cursor-pointer"
                >
                  <ZoomIn size={20} />
                </button>

                <button
                  onClick={handleRotate}
                  className="bg-blue-800 p-3 rounded-full text-white cursor-pointer"
                >
                  <RotateCw size={20} />
                </button>

                <button
                  onClick={handleZoomOut}
                  className="bg-blue-800 p-3 rounded-full text-white cursor-pointer"
                >
                  <ZoomOut size={20} />
                </button>

                <button
                  onClick={() => setIsShareMode(true)}
                  className="bg-blue-800 p-3 rounded-full text-white cursor-pointer"
                >
                  <Share2 size={20} />
                </button>
              </div>

              {/* IMAGE COUNT */}
              {images.length > 1 && (
                <div className="absolute top-6 left-6 text-white text-sm">
                  {currentIndex + 1} / {images.length}
                </div>
              )}
            </>
          )}

          {/* ================= SHARE MODE ================= */}

          {isShareMode && (
            <div className="w-[85%] max-w-5xl">
              <h2 className="text-white text-center text-xl mb-6 font-playfair font-semibold">
                Select Plans to Share
              </h2>

              {/* GRID */}
              {/* <div
                className={`grid gap-6
                ${
                  images.length <= 2
                    ? "grid-cols-2 justify-center place-items-center"
                    : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                }`}
              > */}
              <div
                className={`grid mx-auto
  ${
    images.length === 1
      ? "grid-cols-1 max-w-sm gap-4"
      : images.length === 2
        ? "grid-cols-2 max-w-xl gap-4"
        : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
  }`}
              >
                {images.map((img, i) => {
                  const isSelected = selectedImages.includes(img.url);

                  return (
                    <div
                      key={i}
                      onClick={() => toggleImageSelection(img.url)}
                      className={`relative rounded-xl overflow-hidden cursor-pointer border-4 transition
                      ${isSelected ? "border-blue-800" : "border-transparent"}`}
                    >
                      <img
                        src={img.url}
                        className="w-full h-48 object-contain bg-white"
                      />

                      {/* LABEL */}
                      <div className="absolute bottom-0 w-full bg-black/60 text-white text-center text-xs py-1 font-mori">
                        {selectedApartment}
                      </div>

                      {/* CHECK */}
                      <div className="absolute top-3 right-3">
                        <div
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center
                          ${
                            isSelected
                              ? "bg-blue-800 border-blue-500"
                              : "border-blue-800 "
                          }`}
                        >
                          {isSelected && (
                            <span className="text-white text-[10px] ">✓</span>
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
                  className="
            cursor-pointer
               flex items-center gap-2 lg:gap-3
              bg-blue-800
              text-white px-4 lg:px-6 py-2 lg:py-2.5 rounded-2xl
              shadow-xl transition font-gotham
            "
                  // className="bg-gray-700 text-white px-5 py-2 rounded-lg cursor-pointer bg-bluetheme text-white cursor-pointer"
                >
                  {selectedImages.length === images.length
                    ? "Deselect All"
                    : "Select All"}
                </button>

                <button
                  onClick={shareSelectedImages}
                  // className="bg-blue-600 text-white px-6 py-2 rounded-lg cursor-pointer "
                  className="
            cursor-pointer
               flex items-center gap-2 lg:gap-3
              bg-blue-800
              text-white px-4 lg:px-6 py-2 lg:py-2.5 rounded-2xl
              shadow-xl transition font-gotham
            "
                  v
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

export default BlockApartment;
