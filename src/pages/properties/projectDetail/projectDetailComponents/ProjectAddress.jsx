import { MapPin } from "lucide-react";

const ProjectAddress = ({ projectAddress }) => {
  return (
    <div className="flex items-start gap-3 border-b border-b-gray-200 py-8">
      {/* Icon */}
      <MapPin className="w-4 h-4 text-gray-400 mt-1" />

      {/* Address Content */}
      <div>
        {/* Title */}
        <p className="text-xs font-playfair font-bold tracking-wide text-primary uppercase">
          Property Address
        </p>

        {/* Address Text */}
        <p className="mt-1 text-xs font-mori text-gray-500 leading-relaxed">
          {projectAddress}
        </p>
      </div>
    </div>
  );
};

export default ProjectAddress;
