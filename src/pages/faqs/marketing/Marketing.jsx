import { ArrowLeft, Search } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProjects } from "../../../hooks/projectHooks";
import { useScrollHint } from "../../../hooks/helperHooks";
import ScrollHint from "../../../components/ScrollHint";
import { SpinerLoader } from "../../../components/SpinerLoader";
import MarketingSection from "./marketingComponents/MarketingSection";

const Marketing = () => {
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState("");
  const {
    data: projects = [],
    isLoading,
    isFetching,
  } = useProjects({ staleTime: 2 * 60 * 1000 });

  const filtered = projects.filter((item) =>
    item?.name?.toLowerCase().includes(searchInput.toLowerCase()),
  );

  const { scrollRef, showScrollHint, handleScroll } = useScrollHint(
    filtered.length,
  );

  return (
    <div className="h-full w-full flex flex-col px-4 sm:px-6 pt-6 text-white">
      {/* Header on gradient */}
      <div className="shrink-0 mb-5">
        <div className="flex justify-between">
          <div className="flex items-center gap-3 px-1.5">
            <button
              onClick={() => navigate(-1)}
              className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30
              flex items-center justify-center transition-colors shrink-0"
            >
              <ArrowLeft size={18} className="text-white" />
            </button>
            <div>
              <h1 className="font-playfair font-bold text-2xl text-white leading-tight">
                Marketing Toolkit
              </h1>
              {/* <p className="text-white/60 text-xs">
              Available learning modules for your team
            </p> */}
            </div>
          </div>
          {/* <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white" />
            <input
              placeholder="Search projects"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              // onKeyDown={handleKeyDown}
              className="pl-8 pr-4 py-2 w-36 sm:w-52 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-xs sm:text-sm outline-none text-white placeholder:text-white/40 focus:bg-white/15 focus:border-white/40 transition-all"
            />
          </div> */}
        </div>
      </div>

      {isLoading || isFetching ? (
        <SpinerLoader />
      ) : (
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="relative flex-1 min-h-0 rounded-t-2xl overflow-y-auto scrollbar-hide p-1.5"
        >
          <MarketingSection projects={filtered} />
          {showScrollHint && <ScrollHint />}
        </div>
      )}
    </div>
  );
};
export default Marketing;
