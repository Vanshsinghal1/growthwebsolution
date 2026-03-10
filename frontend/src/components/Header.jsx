import { useState } from "react";
import { Menu, X } from "lucide-react";

function Header() {

  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "#services", label: "Services" },
    { href: "#portfolio", label: "Work" },
    { href: "#why-us", label: "About" },
    { href: "#process", label: "Process" },
    { href: "#contact-cards", label: "Contact" },
  ];

  const handleGetStarted = () => {
    window.location.hash = "contact";
    window.history.pushState({}, "", "?form=true");
  };

  return (

    <header className="sticky top-0 z-50 w-full border-b bg-white backdrop-blur">

      <div className="max-w-7xl mx-auto px-6 py-4">

        <div className="flex items-center justify-between">

          {/* Logo */}

          <a href="/" className="flex items-center gap-2">

            <div className="w-10 h-10 rounded-lg bg-cyan-500 flex items-center justify-center">
              <span className="font-bold text-white text-lg">GW</span>
            </div>

            <span className="font-bold text-gray-900 hidden md:inline">
              GrowthWebSolution
            </span>

          </a>

          {/* Desktop Navigation */}

          <nav className="hidden md:flex items-center gap-8">

            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-700 hover:text-cyan-500 transition-colors"
              >
                {link.label}
              </a>
            ))}

          </nav>

          {/* Desktop Button */}

          <button
            onClick={handleGetStarted}
            className="hidden md:flex bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-2 rounded-lg"
          >
            Get Started
          </button>

          {/* Mobile Menu Button */}

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
          >

            {isOpen ? <X size={24} /> : <Menu size={24} />}

          </button>

        </div>

        {/* Mobile Menu */}

        {isOpen && (

          <nav className="md:hidden mt-4 pb-4 space-y-3 border-t pt-4">

            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block text-gray-700 hover:text-cyan-500 py-2"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}

            <button
              onClick={handleGetStarted}
              className="w-full bg-cyan-500 text-white py-2 rounded-lg mt-4"
            >
              Get Started
            </button>

          </nav>

        )}

      </div>

    </header>

  );
}

export default Header;