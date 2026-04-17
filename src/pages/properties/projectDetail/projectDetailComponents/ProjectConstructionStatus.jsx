import React, { useState } from "react";
import { LayoutGrid, ChevronDown, X, Building2 } from "lucide-react";
import StatusStepper from "../../../../components/StatusStepper";
import { Check } from "lucide-react";

/* ---------------------- DATA ---------------------- */

const towerData = {
  "Tower 2": [
    "Casting of Ultimate Roof top done",
    "Completion of Piling done",
    "Completion of Deck Level done",
    "Casting of 1st Floor done",
    "Casting of 5th Floor done",
    "Casting of 9th Floor done",
    "Casting of 13th Floor done",
    "Casting of 17th Floor done",
    "Casting of 21st Floor done",
    "Casting of 25th Floor done",
    "Casting of 29th Floor done",
    "Casting of 33rd Floor done",
    "Casting of 37th Floor done",
    "Casting of 40th Floor done",
  ],
  "Tower 3": [
    "Casting of Ultimate Roof top done",
    "Completion of Piling done",
    "Completion of Deck Level done",
    "Casting of 1st Floor done",
    "Casting of 5th Floor done",
    "Casting of 9th Floor done",
    "Casting of 13th Floor done",
    "Casting of 17th Floor done",
    "Casting of 21st Floor done",
    "Casting of 25th Floor done",
    "Casting of 29th Floor done",
    "Casting of 33rd Floor done",
    "Casting of 37th Floor done",
    "Casting of 40th Floor done",
  ],
  "Tower 4": [
    "Casting of Ultimate Roof top done",
    "Completion of Piling done",
    "Completion of Deck Level done",
    "Casting of 1st Floor done",
    "Casting of 5th Floor done",
    "Casting of 9th Floor done",
    "Casting of 13th Floor done",
    "Casting of 17th Floor done",
    "Casting of 21st Floor done",
    "Casting of 25th Floor done",
    "Casting of 29th Floor done",
    "Casting of 33rd Floor done",
    "Casting of 37th Floor done",
    "Casting of 40th Floor done",
  ],
};

/* ---------------------- TABS ---------------------- */

const TowerTabs = ({ towers, active, setActive }) => (
  <div className="border-b border-gray-200 py-3">
    <div
      className="flex gap-2 px-5 overflow-x-auto
      [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
    >
      {towers.map((tower) => (
        <button
          key={tower}
          onClick={() => setActive(tower)}
          className={`flex items-center gap-1.5 text-xs px-4 py-2 rounded-full transition whitespace-nowrap
          ${
            active === tower
              ? "bg-bluetheme text-white"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          <Building2 size={14} />
          {tower}
        </button>
      ))}
    </div>
  </div>
);
/* ---------------------- MODAL ---------------------- */

const ConstructionModal = ({ open, setOpen }) => {
  const [activeTower, setActiveTower] = useState("Tower 2");

  if (!open) return null;

  const steps = towerData[activeTower].map((item, index) => ({
    label: item,
    value: index,
    icon: Check,
  }));

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center">
      <div className="w-full max-w-xl max-h-[85vh] flex flex-col bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* HEADER */}

        <div className="flex flex-col py-3 px-5 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-primary">
              Construction Updates
            </h2>

            <X
              className="w-5 h-5 cursor-pointer text-gray-500"
              onClick={() => setOpen(false)}
            />
          </div>

          <span className="text-sm text-blue-400">Sansara Phase 1</span>
        </div>

        {/* TABS */}

        <TowerTabs
          towers={Object.keys(towerData)}
          active={activeTower}
          setActive={setActiveTower}
        />

        {/* STEPPER */}

        <div
          className="py-6 pl-10 pr-8 overflow-y-auto
  [scrollbar-width:none]
  [-ms-overflow-style:none]
  [&::-webkit-scrollbar]:hidden"
        >
          <StatusStepper
            steps={steps}
            currentStep={steps.length}
            alignment="vertical"
            iconSize="w-2 h-2"
            stepPadding="p-2"
            marginVerticalStep="ml-[-1px]"
            // verticalLineHeightWidth="h-16 w-[1px]"

            lessCurrentStepLineColor="bg-gray-300"
            stepNameSize="text-[13px]"
            stepNameColor="text-primary"
            lessCurrentLableStep="text-gray-500"
            maxCurrentStepColor="bg-green-500 border border-green-500"
            equalCurrentStepColor="bg-white border border-green-500 text-green-500"
            lessCurrentStepColor="bg-gray-300 border border-gray-300"
            equalCurrentStepIconColor="text-green-500"
            lessCurrentStepIconColor="text-white"
          />
        </div>
      </div>
    </div>
  );
};

/* ---------------------- MAIN COMPONENT ---------------------- */

const ProjectConstructionStatus = ({ projectStatus }) => {
  const [open, setOpen] = useState(false);

  const STATIC_PROGRESS = 30;

  if (projectStatus !== "Under Construction") return null;

  return (
    <>
      <div className="bg-gray-50 rounded-lg px-4 py-4 mt-3 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <LayoutGrid className="w-4 h-4 text-gray-500" />
            <h2 className="text-sm font-semibold text-gray-700">
              Construction Status
            </h2>
          </div>

          <ChevronDown
            className="w-5 h-5 text-gray-500 cursor-pointer"
            onClick={() => setOpen(true)}
          />
        </div>

        {/* PROGRESS BAR */}

        <div className="w-full">
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-bluetheme h-full transition-all duration-500"
              style={{ width: `${STATIC_PROGRESS}%` }}
            />
          </div>

          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Work in progress</span>
            <span>{STATIC_PROGRESS}% Completed</span>
          </div>
        </div>
      </div>

      <ConstructionModal open={open} setOpen={setOpen} />
    </>
  );
};

export default ProjectConstructionStatus;
