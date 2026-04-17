import { useContext } from "react";
import { Navigate } from "react-router-dom";
import Context from "../context/Context";

const ProtectedRoute = ({ name: Component }) => {
  const { user, loading } = useContext(Context);

  if (loading) {
    return (
      <div className="h-full w-full flex justify-center items-center">
        <p className="text-white text-lg md:text-2xl">Loading...</p>
      </div>
    );
  }
  return user ? <Component /> : <Navigate to="/" replace />;
};

export default ProtectedRoute;
