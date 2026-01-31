import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Logo - Fixed Top Left */}
      <motion.a
        href="#home"
        className="fixed top-6 left-6 z-50 text-xl font-display font-bold gradient-text"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        HA
      </motion.a>

      {/* Desktop Navigation - Centered Pill */}
      <motion.nav
        className="hidden md:block fixed top-6 left-1/2 z-50 w-auto max-w-5xl"
        initial={{ y: -100, x: "-50%", opacity: 0 }}
        animate={{ y: 0, x: "-50%", opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="glass rounded-full px-2 py-2 flex items-center justify-center border border-white/10 shadow-2xl backdrop-blur-xl bg-black/40">
          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="relative px-5 py-2 text-sm font-medium text-muted-foreground hover:text-white transition-all rounded-full hover:bg-white/10"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Button - Fixed Top Right */}
      <motion.button
        className="md:hidden fixed top-6 right-6 z-50 p-2 text-muted-foreground hover:text-white transition-colors glass rounded-full"
        onClick={() => setIsMobileMenuOpen(true)}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Menu className="w-6 h-6" />
      </motion.button>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />

            <motion.div
              className="fixed top-4 right-4 w-64 glass rounded-2xl z-50 p-6 border border-white/10 shadow-2xl bg-black/90"
              initial={{ scale: 0.9, opacity: 0, y: -20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: -20 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              <div className="flex justify-end mb-4">
                <button
                  className="p-2 text-muted-foreground hover:text-white transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col gap-2">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    className="px-4 py-3 text-lg font-medium text-muted-foreground hover:text-white hover:bg-white/10 rounded-xl transition-all"
                    onClick={() => setIsMobileMenuOpen(false)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    {item.name}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
