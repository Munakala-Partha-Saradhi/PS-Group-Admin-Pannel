import { Download, FileText } from "lucide-react";
import whitelogo from "../../../assets/images/logo.png";
import USER_MANNUAL from "../../../assets/reraRegister/User_Mannual.pdf";
import { downloadFile } from "../../../utils/helpers";
const LeftPanel = () => {
  return (
    <div
      className="hidden lg:flex flex-col bg-linear-to-br from-bluetheme to-blue-900 text-white relative overflow-hidden"
      style={{ height: "580px" }}
    >
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-56 h-56 rounded-full border border-white/10 -translate-y-1/4 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-40 h-40 rounded-full border border-white/10 translate-y-1/4 -translate-x-1/4" />
      <div className="absolute top-1/2 left-1/2 w-72 h-72 rounded-full border border-white/5 -translate-x-1/2 -translate-y-1/2" />

      {/* Header — mirrors RightPanel top bar: pt-6 pb-4 border-b, same height */}
      <div className="relative z-10 px-10 pt-6 pb-4 shrink-0 flex items-center">
        <img src={whitelogo} alt="PS Group" className="w-32 h-9" />
      </div>

      {/* Middle content — flex-1 */}
      <div className="relative z-10 flex-1 px-10 pt-8">
        <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-5">
          <FileText className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-playfair font-bold mb-3 leading-snug">
          Register as a RERA Agent
        </h2>
        <p className="text-sm font-mori text-blue-100 leading-relaxed max-w-xs">
          RERA registration is mandatory for all real estate agents in West
          Bengal under the Real Estate (Regulation and Development) Act, 2016.
        </p>
      </div>

      {/* Footer — pinned at bottom, mirrors RightPanel footer exactly */}
      <div className="relative z-10 px-10 pb-6 pt-4 border-t border-white/20 shrink-0 space-y-2.5">
        <p className="text-xs text-white/40 text-center font-gotham">
          Need help getting started?
        </p>
        <button
          onClick={() =>
            downloadFile(USER_MANNUAL, "RERA GUIDENCE USER MANNUAL")
          }
          className="flex items-center justify-center gap-2 w-full cursor-pointer bg-white/15 hover:bg-white/25 transition-colors rounded-xl py-3.5 text-sm font-gotham font-semibold text-white border border-white/20"
        >
          <Download className="w-4 h-4" />
          Download User Manual
        </button>
      </div>
    </div>
  );
};

export default LeftPanel;
