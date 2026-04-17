import AuthLeftCard from "./authComponents/AuthLeftCard";
import AuthRightCard from "./authComponents/AuthRightCard";
import AuthLayout from "../../Layout/AuthLayout";
import { useContext } from "react";
import Context from "../../context/Context";

const Auth = () => {
  const { mode } = useContext(Context);
  return (
    <AuthLayout>
      <div className="w-full sm:max-w-lg md:max-w-xl lg:max-w-4xl xl:max-w-5xl bg-white sm:backdrop-blur-xl rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-[400px_500px] xl:grid-cols-[464px_560px] sm:shadow-2xl">
        <AuthLeftCard />
        <AuthRightCard />
      </div>
    </AuthLayout>
  );
};

export default Auth;
