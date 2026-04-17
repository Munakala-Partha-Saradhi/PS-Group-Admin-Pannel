import React from "react";
import { PrimaryButton } from "../../../components/PrimaryButton";
import { Input } from "../../../components/Input";
import { Lock, Mail } from "lucide-react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useAuth } from "../../../hooks/authHooks";

const ForgotPassword = ({ setMode }) => {
  const { setNewPassword, loginLoading } = useAuth();
  const formik = useFormik({
    initialValues: {
      code: "",
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: Yup.object({
      code: Yup.string()
        .required("Confirmation code is required")
        .length(6, "Code must be exactly 6 digits")
        .matches(/^[0-9]+$/, "Code must contain only numbers"),
      newPassword: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .required("Password is required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("newPassword"), null], "Passwords must match")
        .required("Please confirm your password"),
    }),
    onSubmit: async (values) => {
      try {
        await setNewPassword(values);
        setMode("password");
      } catch (err) {}
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} className="flex flex-col">
      <Input
        icon={<Lock size={16} />}
        placeholder="ENTER CODE"
        type="text"
        name="code"
        formik={formik}
      />
      <Input
        icon={<Lock size={16} />}
        placeholder="NEW PASSWORD"
        type="password"
        name="newPassword"
        formik={formik}
      />
      <Input
        icon={<Lock size={16} />}
        placeholder="CONFIRM NEW PASSWORD"
        type="password"
        name="confirmPassword"
        formik={formik}
      />

      <div className="mt-3">
        <PrimaryButton
          name={loginLoading ? "PLEASE WAIT..." : "Save"}
          disabled={loginLoading}
        />
      </div>

      <div
        className="text-bluetheme font-mori text-sm text-center mt-4 cursor-pointer"
        onClick={() => setMode("password")}
      >
        Back to Login
      </div>
    </form>
  );
};
export default ForgotPassword;
