import { MapPin, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const STATUS_STYLES = {
  "ready to move": "bg-green-100 text-green-700",
  "ready to live": "bg-teal-100 text-teal-700",
  "under construction": "bg-blue-100 text-blue-700",
};

const ProjectsCard = ({ item }) => {
  const nav = useNavigate();

  const handleClick = () => {
    if (!item?.id) return;
    nav(`/projects/${item.id}`);
  };

  const statusKey = item?.project_status?.toLowerCase() ?? "";
  const statusClass = STATUS_STYLES[statusKey] ?? "bg-gray-100 text-gray-500";

  return (
    <div
      className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl cursor-pointer"
      onClick={handleClick}
    >
      {/* IMAGE */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={item?.hero_image_url}
          alt={item.name}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />

        {/* Price tag */}
        <span className="absolute bottom-3 right-0 text-[10px] font-semibold bg-yellow-500 text-white px-3 py-1.5 rounded-l-lg tracking-wide">
          {item?.budget_range}
        </span>

        {/* Arrow on hover */}
        <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
          <ArrowUpRight className="w-3.5 h-3.5 text-white" />
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-4">
        {/* Name */}
        <h3 className="font-playfair font-bold text-sm text-gray-900 mb-1 group-hover:text-bluetheme transition-colors duration-200">
          {item.name}
        </h3>

        {/* Config */}
        <p className="font-mori text-xs text-gray-400 mb-2.5 line-clamp-1">
          {item?.project_category}
        </p>

        {/* Location */}
        <div className="flex items-center gap-1 mb-4">
          <MapPin className="w-3 h-3 text-yellow-500 shrink-0" />
          <span className=" text-xs text-gray-500">{item?.locality}</span>
        </div>

        {/* Status & Actions */}
        <div className="flex justify-between items-center pt-3 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <span className="font-gotham text-[10px] text-gray-400 uppercase tracking-wider">
              Status
            </span>
            <span
              className={`font-gotham text-[10px] font-semibold px-2.5 py-1 rounded-full ${statusClass}`}
            >
              {item?.project_status}
            </span>
          </div>
          
          <button 
            onClick={(e) => {
              e.stopPropagation();
              nav(`/projects/${item?.id}/edit`);
            }}
            className="text-[10px] font-bold uppercase tracking-wider border border-bluetheme/30 bg-blue-50 text-bluetheme px-2 py-1 rounded-md hover:bg-bluetheme hover:text-white transition-colors"
          >
            Edit
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectsCard;
