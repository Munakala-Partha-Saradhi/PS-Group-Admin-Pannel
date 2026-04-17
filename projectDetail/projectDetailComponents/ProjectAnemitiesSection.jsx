import { useState } from "react";
import ProjectAnemitiesCard from "./ProjectAnemitiesCard";
import AnemitiesDetails from "./AnemitiesDetails";

import { useOutletContext } from "react-router-dom";

const ProjectAnemitiesSection = ({ anemities }) => {
  const { sidebarOpen } = useOutletContext();
  const [openAnemities, setOpenAnemities] = useState(false);
  return (
    <>
      <div className="py-8 space-y-5 border-b border-b-gray-200">
        <div className="flex justify-between items-center">
          <h3 className="text-mb font-semibold text-primary font-playfair">
            Amenities
          </h3>
        </div>

        <div
          className={`grid grid-cols-2 sm:grid-cols-3 ${
            sidebarOpen
              ? "md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"
              : "md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6"
          }  gap-3 sm:gap-4`}
        >
          {anemities?.map((anemite, index) => {
            return <ProjectAnemitiesCard key={index} anemite={anemite} />;
          })}
        </div>
      </div>
      {openAnemities && (
        <AnemitiesDetails
          anemities={anemities}
          onClose={() => setOpenAnemities(false)}
        />
      )}
    </>
  );
};
export default ProjectAnemitiesSection;
