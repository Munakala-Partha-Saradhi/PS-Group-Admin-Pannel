import React, { useEffect, useState } from "react";
import { filterImage } from "../../../../utils/helpers";
import AmenitieModel from "./AmenitieModel";

const ProjectAnemitiesCard = ({ anemite }) => {
  const [image, setImage] = useState({});
  const [openAmenities, setOpenAmenities] = useState(false);
  useEffect(() => {
    if (!anemite?.Category) return;

    const imageObj = filterImage(anemite.Category);
    console.log(imageObj);
    setImage(imageObj?.url);
  }, [anemite]);

  return (
    <>
      <div
        className="flex flex-col items-center gap-2 cursor-pointer text-xs text-primary font-semibold text-center shadow-md shadow-blue-100 rounded-2xl p-2.5 sm:p-4 border border-gray-100 transition-all duration-300 hover:scale-[1.07]"
        onClick={() => setOpenAmenities(true)}
      >
        <div className="w-10 sm:w-12 h-10 sm:h-12 flex items-center justify-center bg-black/4 rounded-full">
          <img
            alt={anemite?.category}
            src={image}
            className="w-4 sm:w-6 h-4 sm:h-6"
          />
        </div>
        <span className="text-[10px] sm:text-xs font-gotham font-medium">
          {anemite.Category}
        </span>
      </div>
      {openAmenities && (
        <AmenitieModel
          amenite={anemite}
          onClose={() => setOpenAmenities(false)}
        />
      )}
    </>
  );
};
export default ProjectAnemitiesCard;
