import React from "react";
import { NavLink } from "react-router";
import { FaGithub, FaLinkedin, FaGlobe } from "react-icons/fa";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Country", path: "/country" },
  { name: "Contact", path: "/contact" },
];

const regionLinks = ["Asia", "Europe", "Americas", "Africa", "Oceania"];

function Footer() {
  return (
    <footer className="bg-black cursor-default text-zinc-400 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-zinc-900">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <NavLink
              to="/"
              className="inline-flex items-center gap-2.5 text-white text-2xl font-extrabold tracking-tight"
            >
              <span className="h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
              <span>
                Factori<span className="text-emerald-400">ah</span>
              </span>
            </NavLink>

            <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
              Explore the world, one country at a time. Discover flags, regions,
              and population insights across 250+ nations in a clean, modern
              atlas.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://github.com/thetanmayrathour-dev"
                target="_blank"
                rel="Github"
                aria-label="GitHub"
                className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
              >
                <FaGithub className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/tanmay-rathour-b2ba67376/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
              >
                <FaLinkedin className="w-4 h-4" />
              </a>
              <NavLink
                to="/country"
                aria-label="Explore World"
                className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors"
              >
                <FaGlobe className="w-4 h-4" />
              </NavLink>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    end={link.path === "/"}
                    className={({ isActive }) =>
                      `transition-colors ${
                        isActive
                          ? "text-emerald-400 font-medium"
                          : "text-zinc-400 hover:text-white"
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Regions Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Explore Regions
            </h3>
            <div className="flex flex-wrap gap-2">
              {regionLinks.map((region) => (
                <NavLink
                  key={region}
                  to="/country"
                  className="rounded-lg bg-zinc-950 border border-zinc-800 hover:border-emerald-500/40 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-emerald-400 transition-colors"
                >
                  {region}
                </NavLink>
              ))}
            </div>
            <p className="text-xs text-zinc-500 pt-1">
              Click any region to jump into the global country directory.
            </p>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            © {new Date().getFullYear()} Factoriah. All rights reserved 🤍Tanmay
            Rathour
          </p>
          <div className="flex items-center gap-6">
            <NavLink
              to="/about"
              className="hover:text-zinc-300 transition-colors"
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className="hover:text-zinc-300 transition-colors"
            >
              Contact
            </NavLink>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
