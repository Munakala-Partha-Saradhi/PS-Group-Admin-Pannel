import { useOutletContext } from "react-router-dom";

const ProjectHighlightCard = ({ highlight, length, videoLink }) => {
  const { sidebarOpen } = useOutletContext();
  console.log(length);
  return (
    <div
      className={`${sidebarOpen ? (length <= 2 && videoLink ? "lg:h-fit" : length <= 3 && videoLink ? "xl:h-fit" : "") : length <= 3 && videoLink ? "lg:h-fit" : ""} flex flex-col justify-center items-center gap-1 rounded-xl bg-white px-4 py-6 border border-gray-200`}
    >
      <span className="text-[11px] sm:text-[12.5px] text-center text-bluetheme font-medium tracking-wide uppercase font-gotham">
        {highlight.label}
      </span>
      <span className="text-base sm:text-lg font-semibold text-gray-400 font-mori">
        {highlight.value}
      </span>
    </div>
  );
};

export default ProjectHighlightCard;
