const ProjectOverview = ({ overview }) => {
  return (
    <div className="mt-6">
      <h4 className="text-lg font-bold text-primary mb-2 font-playfair">
        Overview
      </h4>
      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-mori">
        {overview}
      </p>
    </div>
  );
};
export default ProjectOverview;
