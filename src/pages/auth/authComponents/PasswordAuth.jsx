import React, { useContext } from "react";
import { Input } from "../../../components/Input";
import { Mail, Lock } from "lucide-react";
import { PrimaryButton } from "../../../components/PrimaryButton";
import { useFormik } from "formik";
import * as Yup from "yup";
import Context from "../../../context/Context";
import { useAuth } from "../../../hooks/authHooks";

const PasswordAuth = ({ setMode }) => {
  const { loginPassword, loginLoading } = useAuth();
  const { setAuthError } = useContext(Context);
  const formik = useFormik({
    initialValues: {
      identifier: "", // email or phone
      password: "",
    },
    validationSchema: Yup.object({
      identifier: Yup.string()
        .required("Email or phone number is required")
        .test(
          "email-or-phone",
          "Enter a valid email or 10-digit phone number",
          (value) => {
            if (!value) return false;

            const trimmed = value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const phoneRegex = /^[6-9]\d{9}$/; // Indian 10-digit mobile

            return emailRegex.test(trimmed) || phoneRegex.test(trimmed);
          },
        ),
      password: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .required("Password is required"),
    }),
    onSubmit: async (values) => {
      try {
        const { identifier, password } = values;
        const payload = {
          identifier: identifier.includes("@")
            ? identifier.trim()
            : `+91${identifier.trim()}`,
          password,
        };

        await loginPassword(payload);
      } catch (err) {}
    },
  });

  const handleForgotPassword = async () => {
    setMode("verifyEmail");
  };

  return (
    <form onSubmit={formik.handleSubmit}>
      <Input
        icon={<Mail size={16} />}
        placeholder="ENTER EMAIL OR PHONE NUMBER"
        name="identifier"
        formik={formik}
      />

      <Input
        icon={<Lock size={16} />}
        placeholder="ENTER PASSWORD"
        type="password"
        name="password"
        formik={formik}
      />

      <div
        className="text-right text-[11px] sm:text-xs font-gotham text-[#1f3c88] mb-4 cursor-pointer"
        onClick={handleForgotPassword}
      >
        FORGOT PASSWORD
      </div>

      <PrimaryButton
        name={loginLoading ? "PLEASE WAIT..." : "CONTINUE"}
        disabled={loginLoading}
      />

      <p className="text-center text-xs font-gotham mt-6 text-gray-700">
        Or Login With{" "}
        <span
          className="font-mono font-semibold cursor-pointer"
          onClick={() => {
            setAuthError("");
            setMode("otp");
          }}
        >
          OTP
        </span>
      </p>
      <p className="text-center text-xs font-gotham mt-4 text-gray-700">
        Don't have an account?{" "}
        <span
          className="font-mori font-semibold cursor-pointer"
          onClick={() => setMode("register")}
        >
          Register
        </span>
      </p>
    </form>
  );
};
export default PasswordAuth;
