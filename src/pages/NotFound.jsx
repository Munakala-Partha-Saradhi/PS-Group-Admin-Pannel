import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const nav = useNavigate();
  return (
    <div className="h-full flex flex-col items-center justify-center gap-4">
      <p className="text-6xl font-bold text-bluetheme">404</p>
      <p className="text-primary text-lg">Page not found</p>
      <button
        onClick={() => nav("/projects")}
        className="px-6 py-2 bg-bluetheme text-white rounded-lg text-sm"
      >
        Go to Projects
      </button>
    </div>
  );
};
export default NotFound;
