import { Github, Linkedin, Twitter, Mail } from "lucide-react";

function Footer() {

  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: [
      { label: "Website Development", href: "#services" },
      { label: "E-commerce Websites", href: "#" },
      { label: "Website Maintenance", href: "#" },
      { label: "SEO Optimization", href: "#" },
    ],
    Company: [
      { label: "About Us", href: "#" },
      { label: "Our Work", href: "#" },
      { label: "Why Choose Us", href: "#" },
      { label: "Contact", href: "#contact" },
    ],
    Legal: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms & Conditions", href: "#" },
      // { label: "Cookies", href: "#" },
      // { label: "License", href: "#" },
    ],
  };

  return (
    <footer className="bg-gray-900 text-white border-t">

      <div className="max-w-6xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-5 gap-8 mb-12">

          {/* Brand */}

          <div>

            <a href="/" className="flex items-center gap-2 mb-4">

              <div className="w-10 h-10 rounded-lg bg-cyan-500 flex items-center justify-center">
                <span className="font-bold text-white text-lg">GW</span>
              </div>

              <span className="font-bold">GrowthWebSolution</span>

            </a>

            <p className="text-gray-400 text-sm">
             Helping businesses grow online with modern and powerful websites.
            </p>

          </div>

          {/* Links */}

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>

              <h3 className="font-semibold mb-4 text-sm uppercase">
                {category}
              </h3>

              <ul className="space-y-2">

                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}

              </ul>

            </div>
          ))}

        </div>

        {/* Bottom */}

        <div className="border-t border-gray-700 pt-8">

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">

            <p className="text-gray-400 text-sm">
              © {currentYear} GrowthWebSolutions. All rights reserved.
            </p>

            <div className="flex items-center gap-4">

              <a className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center">
                <Github size={20} />
              </a>

              <a className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center">
                <Linkedin size={20} />
              </a>

              <a className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center">
                <Twitter size={20} />
              </a>

              <a
                href="mailto:hello@fitwebsolutions.com"
                className="w-10 h-10 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center"
              >
                <Mail size={20} />
              </a>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;