import { Search, Bell, User, Menu, X } from "lucide-react";
import logo from "../assets/images/blueLogo.jpg";
import { useContext, useState } from "react";
import Notification from "../pages/notification/Notification";
import Context from "../context/Context";
import { useFetchNotifications } from "../hooks/notificationHooks";
const Navbar = ({ onMenuClick, sidebarOpen }) => {
  const { user } = useContext(Context);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [openNotification, setOpenNotification] = useState(false);
  const { data } = useFetchNotifications({
    status: "unread",
  });

  const notifications = data?.notifications || [];

  return (
    <>
      <div className="h-14 xl:h-16 w-full bg-white border-b border-b-gray-200 flex items-center justify-between px-4 xl:px-6 shadow-lg">
        {/* LEFT SECTION */}
        <div className="flex items-center gap-3 flex-1">
          {/* ☰ MENU */}
          {!mobileSearchOpen && (
            <button onClick={onMenuClick} className={`text-primary md:hidden`}>
              <Menu className="w-5 h-5" />
            </button>
          )}

          {/* LOGO */}
          {!mobileSearchOpen && (
            <img
              src={logo}
              alt="PS Group"
              className={`
              h-8 sm:h-9 object-contain
              ${sidebarOpen ? "md:hidden" : "block"}
            `}
            />
          )}

          {/* SEARCH BAR (DESKTOP / TABLET) */}
          <div
            className={`
            hidden sm:flex items-center bg-gray-100 border border-gray-300 rounded-xl px-2
            ${sidebarOpen ? "lg:flex lg:ml-10" : "md:flex"}
            w-56 lg:w-85 xl:w-95
          `}
          >
            <Search className="w-4 h-4 text-primary opacity-70" />
            <input
              type="text"
              placeholder="Search..."
              className="ml-2 py-2 bg-transparent text-xs xl:text-sm font-semibold
            text-primary placeholder:text-gray-300 outline-none w-full"
            />
          </div>

          {/* SEARCH BAR (MOBILE) */}
          {mobileSearchOpen && (
            <div className="flex sm:hidden items-center bg-gray-100 border border-gray-300 rounded-xl px-2 w-full">
              <Search className="w-4 h-4 text-primary opacity-70" />
              <input
                autoFocus
                type="text"
                placeholder="Search..."
                className="ml-2 py-2 bg-transparent text-sm font-semibold
              text-primary placeholder:text-gray-300 outline-none w-full"
              />
            </div>
          )}
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-4">
          {/* BELL (hide when mobile search open) */}
          {!mobileSearchOpen && (
            <div className="relative" onClick={() => setOpenNotification(true)}>
              <Bell className="w-5 h-5 text-secondary cursor-pointer" />
              {notifications.length > 0 && (
                <span className="absolute -top-0.5 right-0.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
              )}
            </div>
          )}

          {/* MOBILE SEARCH TOGGLE */}
          <button
            className="sm:hidden text-primary"
            onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
          >
            {mobileSearchOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Search className="w-5 h-5" />
            )}
          </button>

          {/* USER (DESKTOP ONLY) */}
          {/* USER (SM & MD: ICON ONLY, LG+: NAME + ICON) */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Name only on lg+ */}
            <span className="hidden lg:block text-primary text-xs xl:text-sm font-semibold">
              {user?.member_name || ""}
            </span>

            {/* Avatar */}
            <div className="w-9 h-9 border border-gray-300 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer">
              {user?.member_photo_url ? (
                <img
                  src={user.member_photo_url}
                  alt="Profile"
                  className="rounded-full w-9 h-9"
                />
              ) : (
                <User className="w-4 h-4 text-gray-500" />
              )}
            </div>
          </div>
        </div>
      </div>
      {openNotification && (
        <Notification onClose={() => setOpenNotification(false)} />
      )}
    </>
  );
};

export default Navbar;
