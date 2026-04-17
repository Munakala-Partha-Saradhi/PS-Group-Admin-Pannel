import { ArrowRight } from "lucide-react";
import React from "react";
import ModuleCard from "./ModuleCard";

const ModulesSection = ({ modules }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {modules.map((mod, index) => {
        const Icon = mod.icon;
        return <ModuleCard key={index} mod={mod} Icon={Icon} />;
      })}
    </div>
  );
};
export default ModulesSection;
