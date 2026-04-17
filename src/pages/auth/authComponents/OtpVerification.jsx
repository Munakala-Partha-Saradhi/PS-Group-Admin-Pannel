// import React from "react";
// import { PrimaryButton } from "../../../components/PrimaryButton";

// const OtpVerification = ({ setMode }) => {
//   return (
//     <div className="bg-white h-full justify-center flex flex-col  lg:shadow-xl rounded-xl lg:p-10">
//       <h3 className="text-lg font-semibold text-center mb-2">Enter OTP</h3>
//       <p className="text-xs text-gray-500 text-center mb-6">
//         Enter the OTP sent to your registered mobile number or email
//       </p>

//       <div className="flex justify-between mb-6">
//         {Array.from({ length: 8 }).map((_, i) => (
//           <input
//             key={i}
//             maxLength={1}
//             className="w-7 sm:w-10 lg:w-9 xl:w-10 h-7 sm:h-10 lg:h-9 xl:h-10 border rounded-md text-center text-lg focus:outline-none focus:border-[#1f3c88]"
//           />
//         ))}
//       </div>

//       <div className="text-xs text-center mb-6">
//         Didn’t receive OTP?{" "}
//         <span className="text-[#1f3c88] cursor-pointer font-medium">
//           Resend OTP
//         </span>
//       </div>

//       <PrimaryButton onClick={() => setMode("password")} name="CONTINUE" />
//     </div>
//   );
// };
// export default OtpVerification;

// import React, { useRef, useState, useEffect, useContext } from "react";
// import { PrimaryButton } from "../../../components/PrimaryButton";

// import Context from "../../../context/Context";
// import { useAuth, useOtp } from "../../../hooks/authHooks";
// import { decryptData } from "../../../utils/secureStorage";

// const OtpVerification = ({ setMode, otpLength = 8 }) => {
//   const { authError, setAuthError } = useContext(Context);
//   const { verifyOtp, resendOtp, loginLoading } = useAuth();
//   const { otp, inputRefs, handleChange, handleKeyDown, handlePaste } =
//     useOtp(otpLength);
//   const authData = decryptData(sessionStorage.getItem("user")) || {};
//   const handleVerifyOtp = async () => {
//     try {
//       otpLength === otp.join("").length
//         ? await verifyOtp({ code: otp.join("") })
//         : setAuthError("Please enter the complete 8-digit OTP. ");
//     } catch (err) {}
//   };

//   const handleResendOtp = async () => {
//     try {
//       await resendOtp();
//     } catch (err) {}
//   };
//   return (
//     <div className="bg-white h-full justify-center flex flex-col rounded-xl ">
//       <h3 className="text-lg font-semibold text-center mb-2">
//         Enter {otpLength}-Digit OTP
//       </h3>

//       <p className="text-xs text-gray-500 text-center mb-6">
//         {`Enter the OTP sent to ${authData?.email ? authData?.email : authData?.mobile} to complete the verification process`}
//       </p>

//       <div className="flex justify-between mb-6">
//         {otp.map((value, i) => (
//           <input
//             key={i}
//             ref={(el) => (inputRefs.current[i] = el)}
//             value={value}
//             maxLength={1}
//             inputMode="numeric"
//             onChange={(e) => handleChange(e, i)}
//             onKeyDown={(e) => handleKeyDown(e, i)}
//             onPaste={i === 0 ? handlePaste : undefined}
//             className="w-7 sm:w-10 lg:w-9 xl:w-10 h-7 sm:h-10 lg:h-9 xl:h-10 border rounded-md text-center text-lg focus:outline-none focus:border-[#1f3c88]"
//           />
//         ))}
//       </div>

//       <div
//         className={`text-xs text-center mb-6 ${authError && "text-red-500"}`}
//       >
//         {authError ? authError : " Didn’t receive OTP?"}
//         <span
//           className="text-[#1f3c88] cursor-pointer font-medium"
//           onClick={handleResendOtp}
//         >
//           Resend OTP
//         </span>
//       </div>

//       <PrimaryButton
//         onClick={handleVerifyOtp}
//         name={loginLoading ? "PLEASE WAIT..." : "CONTINUE"}
//         disabled={loginLoading}
//       />
//     </div>
//   );
// };

// export default OtpVerification;

import React, { useContext } from "react";
import { PrimaryButton } from "../../../components/PrimaryButton";
import { ShieldCheck } from "lucide-react";
import Context from "../../../context/Context";
import { useAuth, useOtp } from "../../../hooks/authHooks";
import { decryptData } from "../../../utils/secureStorage";

const OtpVerification = ({ setMode, otpLength = 8 }) => {
  const { authError, setAuthError } = useContext(Context);
  const { verifyOtp, resendOtp, loginLoading } = useAuth();
  const { otp, inputRefs, handleChange, handleKeyDown, handlePaste } =
    useOtp(otpLength);
  const authData = decryptData(sessionStorage.getItem("user")) || {};

  const handleVerifyOtp = async () => {
    try {
      otpLength === otp.join("").length
        ? await verifyOtp({ code: otp.join("") })
        : setAuthError("Please enter the complete 8-digit OTP. ");
    } catch (err) {}
  };

  const handleResendOtp = async () => {
    try {
      await resendOtp();
    } catch (err) {}
  };

  const filledCount = otp.filter((v) => v !== "").length;

  return (
    <div className="bg-white h-full justify-center flex flex-col rounded-xl">
      {/* Icon */}
      <div className="w-14 h-14 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center mx-auto mb-4">
        <ShieldCheck className="w-7 h-7 text-bluetheme" />
      </div>

      <h3 className="text-lg font-playfair text-black font-semibold text-center mb-2">
        Enter {otpLength}-Digit OTP
      </h3>

      <p className="text-xs font-mori text-gray-500 text-center mb-5">
        {`Enter the OTP sent to `}
        <span className="font-medium text-bluetheme">
          {authData?.email ? authData?.email : authData?.mobile}
        </span>
        {` to complete the verification process`}
      </p>

      {/* OTP inputs */}
      <div className="flex justify-between mb-3">
        {otp.map((value, i) => (
          <input
            key={i}
            ref={(el) => (inputRefs.current[i] = el)}
            value={value}
            maxLength={1}
            inputMode="numeric"
            onChange={(e) => handleChange(e, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            onPaste={i === 0 ? handlePaste : undefined}
            className={`w-7 sm:w-10 lg:w-9 xl:w-10 h-7 sm:h-10 lg:h-9 xl:h-10 border rounded-md text-center text-lg font-gotham focus:outline-none transition-colors ${
              value
                ? "border-bluetheme bg-blue-50 text-bluetheme font-semibold"
                : "border-gray-200 focus:border-bluetheme"
            }`}
          />
        ))}
      </div>

      {/* Progress bar */}
      <div className="w-full h-1 bg-gray-100 rounded-full mb-5 overflow-hidden">
        <div
          className="h-full bg-bluetheme rounded-full transition-all duration-300"
          style={{ width: `${(filledCount / otpLength) * 100}%` }}
        />
      </div>

      <div
        className={`text-xs text-center mb-5 font-gotham ${authError ? "text-red-500" : "text-gray-400"}`}
      >
        {authError ? authError : "Didn't receive OTP? "}
        {!authError && (
          <span
            className="text-bluetheme font-mori cursor-pointer font-semibold hover:underline"
            onClick={handleResendOtp}
          >
            Resend OTP
          </span>
        )}
      </div>

      <PrimaryButton
        onClick={handleVerifyOtp}
        name={loginLoading ? "PLEASE WAIT..." : "CONTINUE"}
        disabled={loginLoading}
      />
    </div>
  );
};

export default OtpVerification;
