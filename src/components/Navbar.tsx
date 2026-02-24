import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const Navbar = () => {
  const location = useLocation();

  const links = [
    { path: "/", label: "Home" },
    { path: "/poster", label: "Poster" },
    { path: "/video", label: "Video" },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-glass-border/20"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group link-3d">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center neon-glow-blue">
            <Sparkles className="w-5 h-5 text-foreground" />
          </div>
          <span className="text-xl font-display font-bold text-3d">
            FestGenie AI
          </span>
        </Link>

        <div className="flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 link-3d ${
                location.pathname === link.path
                  ? "text-3d"
                  : "text-3d-muted hover:text-3d-subtle"
              }`}
            >
              {location.pathname === link.path && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 rounded-xl bg-muted/60"
                  transition={{ type: "spring", duration: 0.5 }}
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
