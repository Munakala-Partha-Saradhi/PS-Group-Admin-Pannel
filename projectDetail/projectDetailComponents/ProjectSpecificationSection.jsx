import ProjectSpecificationCard from "./ProjectSpecificationCard";

const ProjectSpecificationSection = ({ specs }) => {
  return (
    <div className="space-y-4 py-5 border-b border-b-gray-300">
      <h3 className="text-base font-semibold text-primary font-playfair">
        Specifications
      </h3>

      <div
        className="
                grid
                grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-3
                gap-4
              "
      >
        {specs.map((item, index) => (
          <ProjectSpecificationCard key={index} item={item} />
        ))}
      </div>
    </div>
  );
};
export default ProjectSpecificationSection;
