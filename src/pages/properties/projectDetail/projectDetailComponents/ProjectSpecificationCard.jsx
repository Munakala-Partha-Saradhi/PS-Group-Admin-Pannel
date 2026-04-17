const ProjectSpecificationCard = ({ item }) => {
  return (
    <div className="overflow-hidden">
      <div
        className="
                      h-40
                      sm:h-45
                      lg:h-37.5
                      xl:h-45
                      2xl:h-50
                      overflow-hidden
                      rounded-2xl
                    "
      >
        <img
          src={item.image}
          alt={item.title}
          className="
                        w-full h-full
                        object-cover
                        transition-transform
                        duration-300
                        hover:scale-105
                      "
        />
      </div>

      <div className="py-3 text-center text-sm font-medium text-primary">
        {item.title}
      </div>
    </div>
  );
};
export default ProjectSpecificationCard;
