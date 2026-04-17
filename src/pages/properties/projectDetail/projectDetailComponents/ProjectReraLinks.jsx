import React from "react";
import { ExternalLink } from "lucide-react";

const ReraWebsite = ({ reraLinks = {} }) => {
  const phases = Object.entries(reraLinks);

  if (!phases.length) return null;

  return (
    <div className="px-4 py-6 w-full">
      {/* TITLE */}
      <div className="flex items-center gap-2 mb-4">
        <ExternalLink className="text-blue-500 w-5 h-5" />
        <h2 className="text-lg font-semibold text-gray-800">RERA Website</h2>
      </div>

      {/* PHASE CARDS */}
      <div className="flex flex-col gap-3">
        {phases.map(([phase, link], index) => {
          const phaseLabel = phase.replace("_", " ").toUpperCase();

          return (
            <a
              key={index}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 hover:shadow-sm hover:border-blue-400 transition"
            >
              {/* LEFT SIDE */}
              <div className="flex flex-col">
                <span className="font-semibold text-gray-800 text-sm">
                  {phaseLabel}
                </span>

                <span className="text-blue-500 text-xs break-all">{link}</span>
              </div>

              {/* RIGHT ICON */}
              <ExternalLink className="text-blue-500 w-4 h-4" />
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default ReraWebsite;
