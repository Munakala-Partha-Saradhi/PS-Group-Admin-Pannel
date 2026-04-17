import React from "react";
import StatusStepper from "../../../components/StatusStepper";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import blueLogo from "../../../assets/images/blueLogo.jpg";

const RightPanel = ({ steps, setMode }) => {
  return (
    <div className="flex flex-col h-screen lg:h-145">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 pt-6 pb-4 shrink-0 border-b border-gray-100">
        <button
          onClick={() => setMode("rera")}
          className="flex items-center gap-1.5 text-sm font-gotham text-gray-500 hover:text-bluetheme transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="lg:hidden">
          <img src={blueLogo} alt="PS Group" className="h-10 object-contain" />
        </div>
        <h2 className="hidden lg:block text-base font-playfair font-semibold text-gray-800">
          Step-by-Step Guide
        </h2>
        <div className="w-10" />
      </div>

      {/* Mobile info card */}
      <div className="lg:hidden mx-5 mt-4 shrink-0">
        <div className="bg-linear-to-br from-bluetheme to-blue-800 rounded-2xl p-4 text-white">
          <p className="text-xs font-mori text-blue-100 leading-relaxed mb-3">
            Follow these steps to register on the official WBRERA portal as a
            real estate agent.
          </p>
          <a
            href="https://rera.wb.gov.in/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-white/20 hover:bg-white/30 rounded-xl py-2 text-xs font-gotham font-medium text-white border border-white/20"
          >
            <Download className="w-3.5 h-3.5" />
            Download User Manual
          </a>
        </div>
      </div>

      {/* Desktop subtitle */}
      <div className="hidden lg:block px-6 pt-4 pb-1 shrink-0">
        <p className="text-xs font-mori text-gray-400">
          Follow the steps below to complete your WBRERA registration.
        </p>
      </div>

      {/* Scrollable stepper */}
      <div className="flex-1 overflow-y-auto px-6 py-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <StatusStepper
          steps={steps}
          currentStep={6}
          iconSize="w-3.5 h-3.5"
          alignment="vertical"
          marginVerticalStep="ml-0"
          verticalLineHeightWidth="h-15 w-[1px]"
          lessCurrentStepLineColor="bg-gray-300"
          lessCurrentLableStep="text-gray-500 font-medium"
          stepNameSize="text-[13px]"
          stepNameColor="text-primary"
          equalCurrentStepIconColor="text-green-500"
          lessCurrentStepIconColor="text-white"
          maxCurrentStepColor="bg-green-500 border border-green-500"
          equalCurrentStepColor="bg-white border border-green-500 text-green-500"
          lessCurrentStepColor="bg-gray-300 border border-gray-300"
        />
      </div>

      {/* Footer */}
      <div className="px-6 pb-6 pt-4 border-t border-gray-100 shrink-0 space-y-2.5">
        <p className="text-xs text-gray-400 text-center font-gotham">
          Already completed these steps?
        </p>
        <button
          onClick={() => setMode("otp")}
          className="w-full flex items-center justify-center gap-2 px-5 py-3.5 bg-bluetheme cursor-pointer text-white rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity"
        >
          Proceed to Login
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default RightPanel;
