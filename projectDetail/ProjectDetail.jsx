import { useOutletContext, useParams } from "react-router-dom";
import FloatingActionButton from "../../../components/FloatingActionButton";
import ProjectDetailsCard from "./projectDetailComponents/ProjectDetailsCard";
import { decryptData } from "../../../utils/secureStorage";
import { SpinerLoader } from "../../../components/SpinerLoader";
import { useProjectById } from "../../../hooks/projectHooks";

const ProjectDetail = () => {
  const { sidebarOpen } = useOutletContext();
  const { id } = useParams();
  const decryptedId = decryptData(decodeURIComponent(id));

  const { isLoading, isFetching } = useProjectById(decryptedId, {
    staleTime: 30 * 1000,
  });

  return (
    <>
      {isLoading || isFetching ? (
        <SpinerLoader />
      ) : (
        <div className="h-full overflow-y-auto scrollbar-hide px-4 sm:px-6 py-10">
          <div
            className={`
          mx-auto space-y-3 transition-all duration-300
          ${
            sidebarOpen
              ? "max-w-5xl xl:max-w-6xl 2xl:max-w-7xl"
              : "max-w-6xl xl:max-w-full"
          }
        `}
          >
            <ProjectDetailsCard />
          </div>

          <FloatingActionButton />
        </div>
      )}
    </>
  );
};

export default ProjectDetail;
