import { signOut } from "aws-amplify/auth";
import logo from "../assets/images/blueLogo.jpg";
import {
  House,
  Calendar,
  Building2,
  FileText,
  Layers,
  Users,
  Info,
  User,
  Menu,
  ShieldCheck,
  LogOut,
  PartyPopper,
  TrendingUp,
} from "lucide-react";
import { MdKeyboardArrowLeft, MdKeyboardArrowRight } from "react-icons/md";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useContext } from "react";
import Context from "../context/Context";

const Sidebar = ({ isOpen, setIsOpen }) => {
  const location = useLocation();
  const nav = useNavigate();
  const { setUser } = useContext(Context);

  const handleLogout = async () => {
    try {
      await signOut();
      setUser(null);
      nav("/", { replace: true });
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const menu = [
    { icon: House, name: "Home", to: "/home" },
    { icon: Users, name: "Clients", to: "/clients" },
    { icon: Calendar, name: "Visits", to: "/visits" },
    { icon: PartyPopper, name: "Events", to: "/events" },
    { icon: Building2, name: "Properties", to: "/properties" },
    // { icon: Wallet, name: "Earnings", to: "/earnings" },
    { icon: TrendingUp, name: "Analytics", to: "/analytics" },
    { icon: FileText, name: "Invoices", to: "/invoices" },
    { icon: Layers, name: "Incentives", to: "/schemes" },
    { icon: Layers, name: "Financials", to: "/financials" },

    { icon: Users, name: "My Team", to: "/myTeam" },
    { icon: Info, name: "About PS Group", to: "/about" },
    { icon: ShieldCheck, name: "FAQs", to: "/faqs" },
    { icon: House, name: "Helpdesk & Tickets", to: "/helpdesk&tickets" },
    { icon: User, name: "My Profile", to: "/profile" },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`
          fixed md:static top-0 left-0 z-50 h-full
          bg-white
         
          transition-all duration-300
          shrink-0
          ${isOpen ? "w-64" : "w-20"}
          md:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
          flex flex-col 
        `}
      >
        {/* Header */}
        <div
          className={`flex items-center ${
            isOpen ? " justify-between" : "justify-center"
          } mb-2 md:mb-6 pt-3 px-3`}
        >
          {isOpen && <img src={logo} className="w-32 h-12" />}

          <button
            title={isOpen ? "Collapse Sidebar" : "Expand Sidebar"}
            onClick={() => setIsOpen(!isOpen)}
            className={`cursor-pointer text-primary  ${
              isOpen ? "pr-2.5 mt-1.5 xl:mt-1 sm:pr-2 ml-auto" : "mt-3"
            }`}
          >
            {isOpen ? <MdKeyboardArrowLeft size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Menu */}
        <nav className="flex flex-col flex-1">
          <div className="flex flex-col px-3">
            {menu.map((item, i) => {
              const Icon = item.icon;
              const active = location.pathname === item.to;

              return (
                <NavLink
                  key={i}
                  to={item.to}
                  title={!isOpen ? item.name : undefined}
                  onClick={() => {
                    if (window.innerWidth <= 768) {
                      setIsOpen(false);
                    }
                  }}
                  className={`flex items-center rounded-md ${
                    isOpen ? "justify-between px-3 " : "justify-center"
                  } py-2.5 text-sm font-semibold
                ${active ? "bg-gray-200 text-blue-800" : "text-primary"}`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    {isOpen && <span className="text-xs">{item.name}</span>}
                  </div>

                  {isOpen && <MdKeyboardArrowRight />}
                </NavLink>
              );
            })}
          </div>
          <div className="mt-auto">
            <div
              className={`
      flex items-center gap-3 py-3 px-6
      text-sm font-semibold cursor-pointer
      ${
        isOpen
          ? "justify-between bg-bluetheme text-white"
          : "justify-center text-primary"
      }
    `}
              title="Logout"
              onClick={handleLogout}
            >
              <div className="flex items-center gap-3">
                <LogOut className="w-4 h-4" />
                {isOpen && <span className="text-xs">Logout</span>}
              </div>
            </div>
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
