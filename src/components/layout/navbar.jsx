import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import forliologo from "../../assets/forliomedialogo.jpeg";
import InstagramIcon from '@mui/icons-material/Instagram';
import XIcon from '@mui/icons-material/X';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

const Navbar = () => {
  const { pathname } = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Our Story", href: "/our-story" },
    { label: "What We Do", href: "/what-we-do" },
    { label: "Our Work", href: "/our-work" },
    { label: "Careers", href: "/careers" },
  ];

  const navlogos = [
    { icon: <InstagramIcon />, href: "https://instagram.com", label: "Instagram" },
    { icon: <XIcon />, href: "https://twitter.com", label: "X" },
    { icon: <LinkedInIcon />, href: "https://linkedin.com", label: "LinkedIn" }
  ];

  const isActive = (href) => {
    if (href === "/" && pathname === "/") return true;
    if (href !== "/" && pathname.startsWith(href)) return true;
    return false;
  };

  return (
    <header className="mb-16">
      <nav className="fixed top-0 left-0 w-full z-50 bg-yellow-400 text-white shadow-md border-b border-white/10">

        {/* Top Navbar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative flex items-center justify-between h-16">

            {/* Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center">
                <img
                  src={forliologo}
                  alt="Forlio Logo"
                  width={50}
                  height={50}
                  className=" scale-150"
                />
              </Link>
            </div>

            {/* Desktop Menu (Centered) */}
            <div className="hidden md:flex  absolute left-1/2 -translate-x-1/2 items-center gap-8">
              {navItems.map((item) => (
                <Link key={item.href} to={item.href}>
<span
  className={`inline-block cursor-pointer text-sm font-semibold tracking-wide transition-transform duration-300 hover:scale-110 ${
    isActive(item.href) ? "text-black" : "text-black"
  }`}
>
  {item.label}
</span>




                </Link>
              ))}
            </div>

            {/* Social Icons (Right) */}
            <div className="hidden md:flex items-center gap-5">
              {navlogos.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="text-black hover:text-black transition-all duration-300 transform hover:scale-110"
                >
                  {item.icon}
                </a>
              ))}
            </div>

            {/* Hamburger Button (Mobile) */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden flex items-center justify-center p-2 text-white/80 hover:text-white"
              aria-label="Toggle menu"
            >
              {isMobileOpen ? <CloseIcon sx={{ fontSize: 28 }} /> : <MenuIcon sx={{ fontSize: 28 }} />}
            </button>

          </div>
        </div>

        {/* Overlay */}
        <div
          className={`fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
            isMobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setIsMobileOpen(false)}
        />

        {/* Mobile Sidebar */}
        <div
          className={`fixed top-16 right-0 h-screen w-[280px] bg-zinc-950 border-l border-white/10 transform transition-transform duration-300 ease-in-out md:hidden ${
            isMobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col p-6 h-full">
            <div className="space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={`block py-3 px-4 rounded-xl text-lg font-bold text-center transition-all ${
                    isActive(item.href)
                      ? "bg-yellow-400 text-black shadow-lg shadow-yellow-400/20"
                      : "text-white/70 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="mt-auto pb-20 flex justify-center gap-8">
              {navlogos.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/40 hover:text-yellow-400 transition-colors"
                >
                  {React.cloneElement(item.icon, { sx: { fontSize: 32 } })}
                </a>
              ))}
            </div>
          </div>
        </div>

      </nav>
    </header>
  );
};

export default Navbar;
