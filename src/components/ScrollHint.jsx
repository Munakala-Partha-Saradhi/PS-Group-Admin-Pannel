import React from "react";
import { ChevronDown } from "lucide-react";

const ScrollHint = () => {
  return (
    <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-bluetheme shadow-lg flex items-center justify-center animate-bounce">
      <ChevronDown size={16} className="text-white" />
    </div>
  );
};

export default ScrollHint;
