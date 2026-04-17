import ProjectImages from "./ProjectImages";
import { useContext } from "react";
import ProjectAnemitiesSection from "./ProjectAnemitiesSection";
import ProjectHighlightSection from "./ProjectHighlightSection";
import MapLocation from "./MapLocation";
import ProjectOverview from "./ProjectOverview";
import ProjectAddress from "./ProjectAddress";
import BlockApartment from "./BlockApartment";
import Context from "../../../../context/Context";
import ProjectConstructionStatus from "./ProjectConstructionStatus";
import ProjectReraLinks from "./ProjectReraLinks";
import ProjectSiteUnitPlans from "./ProjectSiteUnitPlans";

const ProjectDetailsCard = () => {
  const { project } = useContext(Context);
  return (
    <>
      <div className="bg-white flex flex-col space-y-6 py-3">
        <ProjectImages
          images={project?.gallery_content}
          projectName={project?.name}
          reraId={project?.rera_id}
          flyerLink={project?.flyer_link}
          projectStatus={project?.project_status}
        />
        <div className="flex flex-col px-8">
          <ProjectConstructionStatus projectStatus={project?.project_status} />
          <ProjectOverview overview={project?.overview} />
          <ProjectAddress projectAddress={project?.zone} />
          <BlockApartment apartment={project?.pricing?.units} />
          <ProjectHighlightSection
            highlights={project?.highlights?.metrics}
            videoLink={project?.video_link}
            testimonialVideos={project?.testimonial_videos}
          />
          <ProjectAnemitiesSection anemities={project?.amenities?.amenities} />
          <ProjectSiteUnitPlans
            sitePlan={project.site_plan_content}
            unitPlans={project.unit_plan_content}
          />
          <MapLocation
            locality={project.locality}
            location={project.location}
          />
          {/* <MapLocation location={project?.location} /> */}
          <ProjectReraLinks reraLinks={project?.rera_links} />
        </div>
      </div>
    </>
  );
};
export default ProjectDetailsCard;
