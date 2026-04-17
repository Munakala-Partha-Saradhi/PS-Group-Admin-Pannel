import { useOutletContext, useParams, useNavigate } from "react-router-dom";
import FloatingActionButton from "../../../components/FloatingActionButton";
import ProjectDetailsCard from "./projectDetailComponents/ProjectDetailsCard";
import { SpinerLoader } from "../../../components/SpinerLoader";
import { useProjectById } from "../../../hooks/projectHooks";

const ProjectDetail = () => {
  const { sidebarOpen } = useOutletContext();
  const { id } = useParams();
  const nav = useNavigate();

  // Admin panel: plain ID — no encryption needed
  const { isLoading, isFetching, data: project } = useProjectById(id, {
    staleTime: 30 * 1000,
  });

  return (
    <>
      {isLoading || isFetching || !project ? (
        <SpinerLoader />
      ) : (
        <div className="h-full overflow-y-auto scrollbar-hide px-4 sm:px-6 py-10">
          <div className="flex justify-end mb-4">
            <button
              onClick={() => nav(`/projects/${id}/edit`)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl text-sm font-semibold shadow-md transition-colors"
            >
              Edit Project
            </button>
          </div>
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
