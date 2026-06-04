import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import SubsyncLogo from "../images/SubsyncLogo.svg";
import Hamburger from "../images/Hamburger.svg";
import HomeIcon from "../images/HomeIcon.svg";
import SubsIcon from "../images/SubsIcon.svg";
import GroupIcon from "../images/GroupIcon.svg";
import AddIcon from "../images/AddIcon.svg";

const NAV_LINKS = [
  { label: "Home", path: "/home", icon: HomeIcon },
  { label: "Subscriptions", path: "/subscriptions", icon: SubsIcon },
  { label: "Split-Pay", path: "/split-pay", icon: GroupIcon },
  { label: "Add Subscription", path: "/add-subscription", icon: AddIcon },
];

type NavbarProps = {
  profileImage: string | null;
};

const Navbar: React.FC<NavbarProps> = ({ profileImage }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const isActive = (path: string) => location.pathname === path;
  const handleDrawerNavigate = (path: string) => {
    navigate(path);
    setMenuOpen(false);
  };

  const linkClass = (path: string, mobile = false) => `
    font-mono text-white cursor-pointer tracking-[0.02em]
    ${mobile ? "text-[1rem] py-[10px]" : "text-[0.9rem] py-[4px]"}
    relative transition-all duration-200
    ${(isActive(path) || hoveredPath === path)
      ? "shadow-[0_2px_0_0_#ffffff]"
      : "shadow-[0_2px_0_0_transparent]"
    }
  `;

  return (
    <>
      {/* spacer */}
      <div className="h-[72px]" />

      {/* navbar */}
      <nav className="fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between px-8 h-[72px]
        bg-[rgba(255,255,255,0.06)] backdrop-blur-[16px] border-b border-[rgba(255,255,255,0.10)]
        shadow-[0_4px_24px_rgba(0,0,0,0.25)]">

        {/* logo */}
        <img src={SubsyncLogo} className="h-[36px] hidden md:flex cursor-pointer" onClick={() => navigate("/home")} />

        {/* mobile add logo */}
        <img
          src={SubsyncLogo}
          className={`absolute left-1/2 h-[30px] -translate-x-1/2 transition-opacity duration-200 md:hidden cursor-pointer ${
            menuOpen ? "opacity-0" : "opacity-100"
          }`}
          alt="SubSync"
          onClick={() => navigate("/home")}
        />

        {/* links */}
        <div className="hidden md:flex gap-8 items-center">
          {NAV_LINKS.map(link => (
            <button
              key={link.path}
              onClick={() => navigate(link.path)}
              onMouseEnter={() => setHoveredPath(link.path)}
              onMouseLeave={() => setHoveredPath(null)}
              className={linkClass(link.path)}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          {/* profile */}
          <div
            onClick={() => navigate("/profile")}
            onMouseEnter={() => setHoveredPath("/profile")}
            onMouseLeave={() => setHoveredPath(null)}
            className={`hidden cursor-pointer items-end pb-[4px] transition-all duration-200 md:flex ${
              isActive("/profile") || hoveredPath === "/profile"
                ? "shadow-[0_2px_0_0_#ffffff]"
                : "shadow-[0_2px_0_0_transparent]"
            }`}
          >
            <div className="h-9 w-9 overflow-hidden rounded-full bg-white">
              {profileImage ? (
                <img src={profileImage} alt="Profile" className="h-full w-full object-cover" />
              ) : null}
            </div>
          </div>

          <button
            onClick={() => setMenuOpen(p => !p)}
            className="p-1 transition-transform duration-200 hover:scale-110 active:scale-95 md:hidden"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            <img src={Hamburger} width="28" height="28" />
          </button>
        </div>
      </nav>

      {/* overlay */}
      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-[1100] bg-black/45 transition-opacity duration-300
        ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      />

      {/* drawer */}
      <div className={`fixed top-0 left-0 bottom-0 z-[1200] w-[260px]
        bg-[rgba(15,23,55,0.35)] backdrop-blur-[24px]
        border-r border-white/10 shadow-[4px_0_40px_rgba(0,0,0,0.5)]
        flex flex-col p-7 gap-1
        transition-transform duration-300
        ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}>

        <img src={SubsyncLogo} className="mb-7 h-[40px] cursor-pointer" onClick={() => handleDrawerNavigate("/home")} />

        {/* profile */}
        <div
          className="mb-5 flex cursor-pointer items-center gap-3 py-[10px]"
          onMouseEnter={() => setHoveredPath("/profile")}
          onMouseLeave={() => setHoveredPath(null)}
          onClick={() => handleDrawerNavigate("/profile")}
        >
          <div className="w-9 h-9 rounded-full bg-white overflow-hidden">
            {profileImage ? (
              <img src={profileImage} alt="Profile" className="h-full w-full object-cover" />
            ) : null}
          </div>
          <span className={linkClass("/profile", true)}>Profile</span>
        </div>

        <div className="h-[1px] bg-white/10 mb-3" />

        {NAV_LINKS.map(link => (
          <div
            key={link.path}
            onClick={() => handleDrawerNavigate(link.path)}
            onMouseEnter={() => setHoveredPath(link.path)}
            onMouseLeave={() => setHoveredPath(null)}
            className="flex items-center gap-3 cursor-pointer py-[10px]"
          >
            <img src={link.icon} width="20" />
            <span className={linkClass(link.path, true)}>
              {link.label}
            </span>
          </div>
        ))}
      </div>
    </>
  );
};

export default Navbar;
