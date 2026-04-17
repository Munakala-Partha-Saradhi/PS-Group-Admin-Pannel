import ProjectsCard from "./ProjectsCard";

const ProjectsCardSection = ({ projects }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {projects.map((item, index) => (
        <ProjectsCard key={index} item={item} />
      ))}
    </div>
  );
};
export default ProjectsCardSection;
