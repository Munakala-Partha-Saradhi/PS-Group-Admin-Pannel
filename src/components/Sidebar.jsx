import { signOut } from "aws-amplify/auth";
import logo from "../assets/images/blueLogo.jpg";
import {
  Building2,
  FileText,
  Layers,
  PartyPopper,
  TrendingUp,
  Calculator,
  LogOut,
  ChevronLeft,
  Menu,
  HelpCircle,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import Context from "../context/Context";

const menu = [
  { icon: Building2, name: "Projects", to: "/projects" },
  { icon: PartyPopper, name: "Events", to: "/events" },
  { icon: Layers, name: "Schemes", to: "/schemes" },
  { icon: HelpCircle, name: "FAQ", to: "/faqs" },
  { icon: Calculator, name: "Calculators", to: "/calculators" },
  { icon: TrendingUp, name: "Analytics", to: "/analytics" },
];

const Sidebar = ({ isOpen, setIsOpen }) => {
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

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`
          fixed md:static top-0 left-0 z-50 h-full bg-white
          transition-all duration-300 shrink-0 flex flex-col
          ${isOpen ? "w-64" : "w-20"}
          ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* Logo / toggle */}
        <div
          className={`flex items-center ${
            isOpen ? "justify-between px-4" : "justify-center"
          } py-4 border-b border-gray-100`}
        >
          {isOpen && <img src={logo} className="w-28 h-10 object-contain" alt="PS Group" />}
          <button
            title={isOpen ? "Collapse" : "Expand"}
            onClick={() => setIsOpen(!isOpen)}
            className="cursor-pointer text-primary p-1"
          >
            {isOpen ? <ChevronLeft size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Menu */}
        <nav className="flex flex-col flex-1 px-3 py-4 gap-1">
          {menu.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                title={!isOpen ? item.name : undefined}
                onClick={() => window.innerWidth <= 768 && setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors
                  ${isActive
                    ? "bg-bluetheme text-white"
                    : "text-primary hover:bg-gray-100"
                  }
                  ${!isOpen ? "justify-center" : ""}`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                {isOpen && <span>{item.name}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="border-t border-gray-100">
          <button
            onClick={handleLogout}
            title="Logout"
            className={`flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-red-500 hover:bg-red-50 transition-colors
              ${!isOpen ? "justify-center" : ""}`}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {isOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
