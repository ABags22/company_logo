import { Menu } from "lucide-react";
import logo from "../assets/logo@4x.png";

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo + Brand */}
        <div className="flex items-center gap-3 cursor-pointer">
          <img src={logo} alt="Logo" className="h-10 w-10" />
          <span className="text-lg font-bold font-sans text-zinc-900 dark:text-white hover:text-indigo-600 transition-colors duration-300">AlfanBagus</span>
        </div>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-700 dark:text-zinc-300">
          <a href="#home" className="hover:text-indigo-600 transition-colors duration-300">
            Home
          </a>
          <a href="#about" className="hover:text-indigo-600 transition-colors duration-300">
            About
          </a>
          <a href="#projects" className="hover:text-indigo-600 transition-colors duration-300">
            Projects
          </a>
          <a href="#contact" className="hover:text-indigo-600 transition-colors duration-300">
            Contact
          </a>
        </nav>

        {/* Mobile Menu Icon */}
        <button className="md:hidden rounded-lg p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors duration-300">
          <Menu className="h-6 w-6 text-zinc-900 dark:text-zinc-300" />
        </button>
      </div>
    </header>
  );
}
