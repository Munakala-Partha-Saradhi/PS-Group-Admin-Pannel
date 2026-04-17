import { useState } from "react";
import { Filter } from "lucide-react";
import { SpinerLoader } from "../../../components/SpinerLoader";
import { useFilteredProjects, useProjects } from "../../../hooks/projectHooks";
import { useScrollHint } from "../../../hooks/helperHooks";
import ScrollHint from "../../../components/ScrollHint";
import FilterModal from "./projectComponents/FilterModal";
import ProjectsCardSection from "./projectComponents/ProjectsCardSection";

const Projects = () => {
  const [openFilter, setOpenFilter] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    budget: "All",
    status: "All",
    locations: [],
    propertyType: "All",
    sortBy: "relevance",
  });

  const {
    data: projects = [],
    isLoading,
    isFetching,
  } = useProjects({
    staleTime: 2 * 60 * 1000,
  });

  const { filteredProjects, activeCount } = useFilteredProjects(
    projects,
    activeFilters,
  );
  const { scrollRef, showScrollHint, handleScroll } = useScrollHint(
    filteredProjects.length,
  );

  return (
    <>
      {isLoading || isFetching ? (
        <SpinerLoader />
      ) : (
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="relative h-full overflow-y-auto scrollbar-hide px-4 sm:px-6 py-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="font-gotham text-[10px] uppercase tracking-[0.2em] text-white/40 mb-1">
                PS Group
              </p>
              <h1 className="font-playfair font-bold text-xl sm:text-2xl text-white">
                Projects
              </h1>
            </div>
            <div className="flex flex-col items-end gap-2">
              <button
                onClick={() => window.location.href = "/projects/new"}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
                style={{zIndex: 10}}
              >
                + New Project
              </button>
              <div className="font-mori text-xs text-white/50">
                {filteredProjects.length} projects found
              </div>
            </div>
          </div>

          {/* Empty state */}
          {filteredProjects.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 gap-3">
              <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                <Filter size={22} className="text-white/40" />
              </div>
              <p className="text-white font-semibold text-sm">
                No projects found
              </p>
              <p className="text-white/50 text-xs text-center">
                Try adjusting your filters
              </p>
              <button
                onClick={() =>
                  setActiveFilters({
                    budget: "All",
                    status: "All",
                    locations: [],
                    propertyType: "All",
                    sortBy: "relevance",
                  })
                }
                className="mt-1 text-xs font-semibold text-blue-300
                  hover:text-blue-200 underline underline-offset-2"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <ProjectsCardSection projects={filteredProjects} />
          )}

          {/* Floating Filter Button */}
          <button
            onClick={() => setOpenFilter(true)}
            className="fixed bottom-6 right-6 w-12 h-12 rounded-full
              bg-blue-600 text-white flex items-center justify-center
              shadow-lg hover:bg-blue-700 transition-colors"
          >
            <Filter className="w-5 h-5" />
            {/* Active filter badge */}
            {activeCount > 0 && (
              <span
                className="absolute -top-1 -right-1 w-5 h-5 rounded-full
                bg-red-500 text-white text-[10px] font-bold
                flex items-center justify-center"
              >
                {activeCount}
              </span>
            )}
          </button>

          {showScrollHint && <ScrollHint />}
        </div>
      )}

      {openFilter && (
        <FilterModal
          initialFilters={activeFilters}
          onApply={(filters) => setActiveFilters(filters)}
          onClose={() => setOpenFilter(false)}
        />
      )}
    </>
  );
};

export default Projects;
