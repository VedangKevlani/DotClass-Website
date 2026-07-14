import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import clsx from "clsx";

/* -------------------------------------------------------
   Menu Configuration (Extensible)
------------------------------------------------------- */

const MENU_ITEMS = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Careers", path: "/careers" },
  { label: "Contact Us", path: "/contact" },
];

/* -------------------------------------------------------
   Component
------------------------------------------------------- */

export default function EliteNavbar() {
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  /* ---------------- Scroll Detection ---------------- */

  useEffect(() => {
    const handler = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <header
        className={clsx(
          "fixed top-0 left-0 w-full z-50 transition-all duration-500",
          scrolled
            ? "bg-white shadow-lg h-20 border-b border-gray-100"
            : "bg-white/95 backdrop-blur-3xl h-24 border-b border-white/20"
        )}
      >
        <div className="max-w-7xl mx-auto h-full flex items-center justify-between px-10">

          {/* ================= Logo ================= */}

          <Link to="/" className="flex items-center gap-3 group">
            <span className="font-semibold tracking-tight text-lg">
              <img src="/dotclass-logo.svg" alt="DotClass Logo" className="h-10" />
            </span>
          </Link>

          {/* ================= Menu ================= */}

          <nav className="hidden md:flex items-center gap-9 text-sm font-medium text-gray-600">
            {MENU_ITEMS.map((item) => {
              const active =
                location.pathname === item.path ||
                (item.path === "/" && location.pathname === "/");

              return (
                <Link to={item.path} key={item.label} className="relative">
                  <motion.span
                    whileHover={{ y: -2 }}
                    className={clsx(
                      "cursor-pointer transition-all",
                      active
                        ? "text-[#47BA74] font-semibold"
                        : "hover:text-[#47BA74]"
                    )}
                  >
                    {item.label}
                  </motion.span>
                </Link>
              );
            })}
          </nav>

          {/* ================= Right Controls ================= */}

          <div className="flex items-center gap-3 md:gap-5">

            {/* Hamburger Menu (Mobile Only) */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden w-11 h-11 rounded-xl border-2 border-gray-100 flex items-center justify-center hover:border-[#47BA74] bg-white shadow-md transition"
            >
              {isMobileMenuOpen ? <X size={22} className="text-[#47BA74]" /> : <Menu size={22} className="text-gray-700" />}
            </button>
          </div>

        </div>
      </header>

      {/* ================= Mobile Navigation Drawer ================= */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[55] md:hidden"
            />
            
            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-[280px] bg-white shadow-[0_0_50px_rgba(0,0,0,0.2)] z-[60] md:hidden flex flex-col pt-32 px-8 pb-10"
            >
              <nav className="flex flex-col gap-6 mb-12">
                {MENU_ITEMS.map((item) => (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={clsx(
                      "text-lg font-semibold transition-colors",
                      location.pathname === item.path ? "text-[#47BA74]" : "text-gray-700 hover:text-[#47BA74]"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>

  );
}