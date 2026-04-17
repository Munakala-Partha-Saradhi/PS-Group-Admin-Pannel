import React, { useContext, useState } from "react";
import logo from "../../../assets/icons/blueLogo.svg";
import PasswordAuth from "./PasswordAuth";
import ForgotPassword from "./ForgotPassword";
import Context from "../../../context/Context";
import VerifyEmail from "./VerifyEmail";

const AuthRightCard = () => {
  const { authError, mode, setMode } = useContext(Context);
  return (
    <div
      className={`flex flex-col justify-start py-10 px-4 sm:px-12 text-primary`}
    >
      <div className="lg:hidden">
        <img
          src={logo}
          alt="PS Group"
          className="w-[60%] sm:w-[50%] md:w-[40%] object-contain mx-auto"
        />
      </div>

      <div className="">
        <h2
          className={`text-lg sm:text-xl lg:text-2xl font-playfair font-semibold text-center text-black ${
            mode !== "verifyEmail" ? "mb-3 lg:mb-4" : "mb-2"
          }  tracking-wide`}
        >
          {mode === "verifyEmail"
              ? "RESET PASSWORD"
              : mode === "forgotPassword"
                ? "SET NEW PASSWORD"
                : "ADMIN LOGIN"}
        </h2>

        {mode === "verifyEmail" && (
          <div className="font-mori text-center text-xs mb-3 lg:mb-4">
            We'll send a verification code to this email. Make sure it matches
            your registered account.
          </div>
        )}

        <div
          className={`text-red-500 text-xs font-mori text-center ${
            authError ? "visible" : "invisible"
          } mb-3 lg:mb-4`}
        >
          {authError ? authError : "R"}
        </div>
        
        {/* Default to password authentication for Admin */}
        {mode === "admin" && <PasswordAuth setMode={setMode} />}
        {mode === "verifyEmail" && <VerifyEmail setMode={setMode} />}
        {mode === "forgotPassword" && <ForgotPassword setMode={setMode} />}
      </div>
    </div>
  );
};
export default AuthRightCard;
