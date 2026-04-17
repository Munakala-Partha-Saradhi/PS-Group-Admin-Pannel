import ProjectHighlightCard from "./ProjectHighlightCard";
import { useOutletContext } from "react-router-dom";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ProjectHighlightSection = ({
  highlights,
  videoLink,
  testimonialVideos = [],
}) => {
  const { sidebarOpen } = useOutletContext();

  const videos = [
    ...(videoLink ? [{ url: videoLink }] : []),
    ...testimonialVideos.map((v) => ({ url: v })),
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [pauseAutoSlide, setPauseAutoSlide] = useState(false);

  // autoplay
  useEffect(() => {
    if (videos.length <= 1 || pauseAutoSlide) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % videos.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [videos.length, pauseAutoSlide]);

  function getYouTubeID(url) {
    if (!url) return null;
    const match = url.match(
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([^&?/]+)/,
    );

    return match ? match[1] : null;
  }

  const videoId = getYouTubeID(videos[currentIndex]?.url);

  const src = videoId ? `https://www.youtube.com/embed/${videoId}` : "";

  const nextSlide = () => {
    setPauseAutoSlide(true);
    setCurrentIndex((prev) => (prev + 1) % videos.length);
  };

  const prevSlide = () => {
    setPauseAutoSlide(true);
    setCurrentIndex((prev) => (prev - 1 + videos.length) % videos.length);
  };

  return (
    <div className="py-8 space-y-5 border-b border-gray-200">
      <h3 className="text-base font-semibold text-primary">Highlights</h3>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* LEFT HIGHLIGHTS */}

        <div
          className={`${
            videos.length ? "w-full lg:w-1/2" : "w-full"
          } grid grid-cols-2 sm:grid-cols-3 ${
            sidebarOpen
              ? `md:grid-cols-2 ${
                  videos.length
                    ? "lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
                    : "lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"
                }`
              : `md:grid-cols-3 ${
                  videos.length
                    ? "lg:grid-cols-3 2xl:grid-cols-5"
                    : "lg:grid-cols-4 2xl:grid-cols-6"
                }`
          } gap-3 sm:gap-4`}
        >
          {highlights?.map((highlight, index) => (
            <ProjectHighlightCard
              key={index}
              highlight={highlight}
              length={highlights.length}
            />
          ))}
        </div>

        {/* RIGHT VIDEO */}

        {videoId && (
          <div
            className="relative w-full lg:w-1/2 aspect-video bg-black rounded-xl overflow-hidden"
            onMouseEnter={() => setPauseAutoSlide(true)}
          >
            <iframe
              key={currentIndex}
              className="w-full h-full"
              src={src}
              title="YouTube video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />

            {videos.length > 1 && (
              <>
                <button
                  onClick={prevSlide}
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full"
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  onClick={nextSlide}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full"
                >
                  <ChevronRight size={20} />
                </button>

                {/* dots */}
                <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
                  {videos.map((_, i) => (
                    <div
                      key={i}
                      className={`h-2 rounded-full transition-all ${
                        currentIndex === i ? "w-6 bg-white" : "w-2 bg-white/50"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectHighlightSection;
