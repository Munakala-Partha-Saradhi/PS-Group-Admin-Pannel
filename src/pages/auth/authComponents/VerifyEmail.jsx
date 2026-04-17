import { Mail } from "lucide-react";
import React from "react";
import { PrimaryButton } from "../../../components/PrimaryButton";
import { Input } from "../../../components/Input";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useAuth } from "../../../hooks/authHooks";
const VerifyEmail = ({ setMode }) => {
  const { resetPasswordOtp, loginLoading } = useAuth();
  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
    }),
    onSubmit: async (values) => {
      try {
        await resetPasswordOtp(values);
        setMode("forgotPassword");
      } catch (err) {}
    },
  });
  return (
    <form onSubmit={formik.handleSubmit} className="flex flex-col">
      <Input
        icon={<Mail size={16} />}
        placeholder="ENTER EMAIL"
        name="email"
        type="email"
        formik={formik}
      />

      <div className="mt-3">
        <PrimaryButton
          name={loginLoading ? "PLEASE WAIT..." : "CONTINUE"}
          disabled={loginLoading}
        />
      </div>
      <div
        className="text-bluetheme font-mori text-sm text-center mt-12 cursor-pointer"
        onClick={() => setMode("password")}
      >
        Back to Login
      </div>
    </form>
  );
};
export default VerifyEmail;
