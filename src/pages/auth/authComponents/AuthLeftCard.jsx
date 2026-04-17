import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../../../assets/icons/blueLogo.svg";
import { LayoutDashboard, ShieldCheck, Users } from "lucide-react";

const SLIDES = [
  {
    title: "Intelligent Scheduling",
    icon: Users,
    description: "Schedule site visits and secure unit blockings in real time.",
  },
  {
    title: "Easy Tracking",
    icon: LayoutDashboard,
    description:
      "Get instant visibility on your prospect’s progress. Quick updates, smarter follow-ups.",
  },
  {
    title: "Full Transparency",
    icon: ShieldCheck,
    description:
      "Payment processes made transparent and efficient like never before.",
  },
];

const variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
};

const AuthLeftCard = () => {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((s) => (s + 1) % SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const Icon = SLIDES[slide].icon;

  return (
    <div className="hidden lg:flex flex-col items-center py-10 px-12 bg-gray-50">
      {/* LOGO */}
      <div className="mb-10">
        <img src={logo} alt="PS Group" className="w-[80%] mx-auto" />
      </div>

      {/* ICON */}
      <div className="w-20 h-20 rounded-full border bg-white flex items-center justify-center mb-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide}
            variants={variants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <Icon className="w-10 h-10 text-primary" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* TEXT */}
      <div className="h-25 flex flex-col items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide}
            variants={variants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <h3 className="text-lg font-playfair font-semibold text-gray-800 mb-2 text-center">
              {SLIDES[slide].title}
            </h3>
            <p className="text-sm text-center font-mori text-gray-500 max-w-sm leading-relaxed">
              {SLIDES[slide].description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* DOTS */}
      <div className="flex gap-2 mt-8">
        {SLIDES.map((_, i) => (
          <span
            key={i}
            onClick={() => setSlide(i)}
            className={`w-2 h-2 rounded-full transition-colors ${
              slide === i ? "bg-orange-400" : "bg-orange-200"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default AuthLeftCard;
