import { useContext, useState } from "react";
import { Calendar, Lock, Plus, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import NotificationPopUp from "./NotificationPopUp";
import ScheduleVisit from "../pages/visits/ScheduleVisit";
import RequestBlock from "../pages/properties/blockedProperty/RequestBlock";
import Context from "../context/Context";
const FloatingActionButton = () => {
  const nav = useNavigate();
  const { project } = useContext(Context);
  const [open, setOpen] = useState(false);
  const [openBlockProperty, setOpenBlockProperty] = useState(false);
  const [openScheduleVisit, setOpenScheduleVisit] = useState(false);
  const [confirmBlock, setConfirmBlock] = useState(false);

  return (
    <>
      {/* POPUP ACTIONS */}
      {open && (
        <div className="fixed bottom-20 lg:bottom-22 right-4 sm:right-6 lg:right-10 z-30 space-y-3 p-2.5 lg:p-4 rounded-lg bg-white border border-gray-400 text-xs font-semibold">
          <button
            className="
            cursor-pointer
               flex items-center gap-2 lg:gap-3
              bg-blue-800
              text-white px-4 lg:px-6 py-2 lg:py-2.5 rounded-2xl
              shadow-xl transition
            "
            onClick={() => setOpenScheduleVisit(true)}
          >
            <Calendar className="size-3 lg:size-4" />
            Schedule Visit
          </button>

          <button
            className="
               flex items-center gap-2 lg:gap-3
             border border-gray-400 lg:border-2 lg:border-gray-400
              text-black bg-gray-300 lg:bg-transparent px-4 lg:px-6 py-2 lg:py-2.5 rounded-2xl
              shadow-xl transition cursor-pointer
            "
            onClick={() => {
              setOpenBlockProperty(true);
              setOpen(false);
            }}
          >
            <Lock className="size-3 lg:size-4" />
            Block Property
          </button>
        </div>
      )}

      {/* FLOATING BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className={` fixed bottom-6 right-4 sm:right-10 z-30
           ${open ? "p-2.5 lg:p-3.5" : " px-5 py-2 lg:px-6"} rounded-full
          bg-blue-800
          text-white flex items-center justify-center
          shadow-2xl transition cursor-pointer`}
      >
        {open ? (
          <X className="size-5 lg:size-6" />
        ) : (
          <div className="flex items-center gap-1.5 lg:gap-2 text-sm lg:text-base">
            <Plus className="size-4" />
            <span>Action</span>
          </div>
        )}
      </button>

      {openScheduleVisit && (
        <ScheduleVisit onClose={() => setOpenScheduleVisit(false)} />
      )}
      {openBlockProperty && (
        <RequestBlock
          project={project}
          onClose={() => setOpenBlockProperty(false)}
        />
      )}
      {confirmBlock && (
        <NotificationPopUp
          from="blockProperty"
          type="Requested!"
          onClose={() => setConfirmBlock(false)}
        />
      )}
    </>
  );
};

export default FloatingActionButton;
