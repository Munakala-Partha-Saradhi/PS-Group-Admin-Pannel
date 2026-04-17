import { Input } from "../../../components/Input";
import { Mail, Phone } from "lucide-react";
import { PrimaryButton } from "../../../components/PrimaryButton";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useContext } from "react";
import Context from "../../../context/Context";
import { useAuth } from "../../../hooks/authHooks";

const OtpAuth = ({ setMode }) => {
  const { loginOtp, loginLoading } = useAuth();
  const { setAuthError } = useContext(Context);

  const formik = useFormik({
    initialValues: { mobile: "", email: "" },
    validationSchema: Yup.object({
      mobile: Yup.string()
        .matches(/^[0-9]{10}$/, "Enter a valid 10 digit mobile number")
        .nullable(),
      email: Yup.string().email("Enter a valid email").nullable(),
    }),

    onSubmit: async (values) => {
      try {
        const { mobile } = values;
        const phone = mobile ? `+91${mobile.trim()}` : null;
        await loginOtp({ ...values, mobile: phone });
        setMode("otpVerify");
      } catch (err) {}
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <Input
        icon={<Phone size={16} />}
        placeholder="REGISTERED MOBILE NUMBER"
        name="mobile"
        formik={formik}
      />
      <div className="text-center text-xs text-gray-400 my-4">OR</div>
      <Input
        icon={<Mail size={16} />}
        placeholder="REGISTERED EMAIL"
        name="email"
        formik={formik}
      />

      <PrimaryButton
        type="submit"
        name={loginLoading ? "LOADING..." : "CONTINUE"}
        disabled={loginLoading}
      />

      <p className="text-center font-gotham text-xs mt-6 text-gray-700">
        Or Login With{" "}
        <span
          className="font-mori font-semibold cursor-pointer"
          onClick={() => {
            setAuthError("");
            setMode("password");
          }}
        >
          Password
        </span>
      </p>
      <p className="text-center font-gotham text-xs mt-4 text-gray-700">
        Don't have an account?{" "}
        <span
          className=" font-mori font-semibold cursor-pointer"
          onClick={() => setMode("register")}
        >
          Register
        </span>
      </p>
    </form>
  );
};

export default OtpAuth;
