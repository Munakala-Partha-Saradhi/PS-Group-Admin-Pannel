import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Context from "../context/Context";
import GlobalVideo from "../components/GlobalVideo";

const AuthLayout = ({ children }) => {
  const nav = useNavigate();
  const { user, loading, setMode, mode } = useContext(Context);
  useEffect(() => {
    if (!loading && user) {
      nav("/home");
    }
    setMode("rera");
  }, [user, loading, nav]);

  if (loading || user) {
    return <></>;
  }
  return (
    <div
      className={`relative min-h-screen w-full flex items-center justify-center ${mode !== "reraGuide" && "px-3 md:px-10"} lg:px-4 overflow-hidden`}
    >
      <GlobalVideo />
      {children}
    </div>
  );
};

export default AuthLayout;
