import { Search, User, Menu, X } from "lucide-react";
import logo from "../assets/images/blueLogo.jpg";
import { useContext, useState } from "react";
import Context from "../context/Context";

const Navbar = ({ onMenuClick, sidebarOpen }) => {
  const { user } = useContext(Context);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <div className="h-14 xl:h-16 w-full bg-white border-b border-b-gray-200 flex items-center justify-between px-4 xl:px-6 shadow-sm">
      {/* LEFT */}
      <div className="flex items-center gap-3 flex-1">
        {!mobileSearchOpen && (
          <button onClick={onMenuClick} className="text-primary md:hidden">
            <Menu className="w-5 h-5" />
          </button>
        )}

        {!mobileSearchOpen && (
          <img
            src={logo}
            alt="PS Group Admin"
            className={`h-8 sm:h-9 object-contain ${sidebarOpen ? "md:hidden" : "block"}`}
          />
        )}

        <div
          className={`hidden sm:flex items-center bg-gray-100 border border-gray-300 rounded-xl px-2
            ${sidebarOpen ? "lg:flex lg:ml-10" : "md:flex"} w-56 lg:w-85 xl:w-95`}
        >
          <Search className="w-4 h-4 text-primary opacity-70" />
          <input
            type="text"
            placeholder="Search..."
            className="ml-2 py-2 bg-transparent text-xs xl:text-sm font-semibold text-primary placeholder:text-gray-300 outline-none w-full"
          />
        </div>

        {mobileSearchOpen && (
          <div className="flex sm:hidden items-center bg-gray-100 border border-gray-300 rounded-xl px-2 w-full">
            <Search className="w-4 h-4 text-primary opacity-70" />
            <input
              autoFocus
              type="text"
              placeholder="Search..."
              className="ml-2 py-2 bg-transparent text-sm font-semibold text-primary placeholder:text-gray-300 outline-none w-full"
            />
          </div>
        )}
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">
        <button
          className="sm:hidden text-primary"
          onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
        >
          {mobileSearchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
        </button>

        <div className="hidden sm:flex items-center gap-3">
          <span className="hidden lg:block text-primary text-xs xl:text-sm font-semibold">
            {user?.name || "Admin"}
          </span>
          <div className="w-9 h-9 border border-gray-300 bg-bluetheme rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
