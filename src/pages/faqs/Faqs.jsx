import {
  ArrowLeft,
  ArrowRight,
  Send,
  LayoutGrid,
  HelpCircle,
  Shield,
  Presentation,
  FileCheck,
  Plus,
} from "lucide-react";
import { useScrollHint } from "../../hooks/helperHooks";
import ScrollHint from "../../components/ScrollHint";
import ModulesSection from "./faqsComponents/Module";
import { useNavigate } from "react-router-dom";
import { RERA_PDFS, PROJECT_FAQ_PDFS } from "./faqsComponents/faqsData";

const modules = [
  {
    id: 1,
    name: "Marketing Collaterals",
    description: "Brochures, banners, and promotional materials",
    icon: Send,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    route: "/faqs/marketing",
    totalFile: 10,
  },
  {
    id: 2,
    name: "RERA",
    description: "Regulatory compliance and RERA documentation",
    icon: LayoutGrid,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    modal: true,
    pdfs: RERA_PDFS,
    totalFile: 10,
  },
  {
    id: 3,
    name: "Project FAQ",
    description: "Common questions and answers about projects",
    icon: HelpCircle,
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
    modal: true,
    pdfs: PROJECT_FAQ_PDFS,
    totalFile: 10,
  },
  {
    id: 4,
    name: "Brokerage Policies",
    description: "Commission structure and brokerage guidelines",
    icon: Shield,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",

    totalFile: 0,
  },
  {
    id: 5,
    name: "Pitch Decks",
    description: "Presentation decks for client meetings",
    icon: Presentation,
    iconBg: "bg-green-50",
    iconColor: "text-green-600",

    totalFile: 0,
  },
  {
    id: 6,
    name: "Legal Forms",
    description: "Agreements, contracts and legal documents",
    icon: FileCheck,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",

    totalFile: 0,
  },
];

const Faqs = () => {
  const navigate = useNavigate();
  const { scrollRef, showScrollHint, handleScroll } = useScrollHint(1);

  return (
    <div className="h-full w-full flex flex-col px-4 sm:px-6 pt-6 text-white">
      {/* Header on gradient */}
      <div className="shrink-0 mb-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30
                flex items-center justify-center transition-colors shrink-0"
            >
              <ArrowLeft size={18} className="text-white" />
            </button>
            <div>
              <h1 className="font-playfair font-bold text-2xl text-white leading-tight">
                Training
              </h1>
              <p className="text-white/60 text-xs">
                Available learning modules for your team
              </p>
            </div>
          </div>
          {/* Admin: New Module */}
          <button
            onClick={() => navigate("/faqs/new")}
            className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm border border-white/30 text-white px-3 py-2 rounded-xl text-xs font-semibold hover:bg-white/30 transition shrink-0"
          >
            <Plus size={14} /> New Module
          </button>
        </div>
      </div>

      {/* White content sheet */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="relative flex-1 min-h-0 bg-white rounded-t-2xl overflow-hidden"
      >
        <div className="h-full overflow-y-auto scrollbar-hide px-4 sm:px-6 py-6">
          <p className="text-lg font-playfair font-semibold text-primary uppercase tracking-widest mb-5">
            Available Modules
          </p>

          <ModulesSection modules={modules} />
        </div>
        {showScrollHint && <ScrollHint />}
      </div>
    </div>
  );
};

export default Faqs;
