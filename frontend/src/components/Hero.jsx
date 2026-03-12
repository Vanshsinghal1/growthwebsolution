import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import laptop from "../assets/laptop.png";

function Hero() {

  const [projects, setProjects] = useState(0);
  const [clients, setClients] = useState(0);
  const [experience, setExperience] = useState(0);

  useEffect(() => {

    const projectInterval = setInterval(() => {
      setProjects((prev) => {
        if (prev < 50) return prev + 1;
        clearInterval(projectInterval);
        return 50;
      });
    }, 40);

    const clientInterval = setInterval(() => {
      setClients((prev) => {
        if (prev < 99) return prev + 1;
        clearInterval(clientInterval);
        return 99;
      });
    }, 20);

    const expInterval = setInterval(() => {
      setExperience((prev) => {
        if (prev < 8) return prev + 1;
        clearInterval(expInterval);
        return 8;
      });
    }, 120);

  }, []);

  const goToContact = () => {
    window.location.hash = "contact";
  };

  const goToPortfolio = () => {
    window.location.hash = "portfolio";
  };

  return (

    <section className="relative min-h-screen flex items-center overflow-hidden pt-0 pb-20 px-4">

      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10">

        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-400/20 rounded-full blur-3xl opacity-50"></div>

        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-400/10 rounded-full blur-3xl opacity-30"></div>

      </div>

      <div className="max-w-7xl mx-auto">

        <div className="grid md:grid-cols-2 gap-5 items-center">

          {/* LEFT CONTENT */}
          <div className="space-y-8">

            <div className="space-y-4">

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Web Solutions Built for Growth
              </h1>

              <p className="text-lg text-gray-600 leading-relaxed">
                We create powerful, scalable websites and digital solutions that help businesses
                attract and engage more customers online and increase business growth.
              </p>

            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">

              <button
                onClick={goToContact}
                className="flex items-center justify-center bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-lg"
              >
                Start Your Project
                <ArrowRight className="ml-2 w-4 h-4" />
              </button>

              <button
                onClick={goToPortfolio}
                className="border border-gray-300 hover:bg-gray-100 px-6 py-3 rounded-lg"
              >
                View Our Work
              </button>

            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t">

              <div>
                <div className="text-2xl font-bold text-cyan-500">{projects}+</div>
                <p className="text-sm text-gray-500">Projects Delivered</p>
              </div>

              <div>
                <div className="text-2xl font-bold text-cyan-500">{clients}%</div>
                <p className="text-sm text-gray-500">Client Satisfaction</p>
              </div>

              <div>
                <div className="text-2xl font-bold text-cyan-500">{experience}+</div>
                <p className="text-sm text-gray-500">Years Experience</p>
              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="hidden md:flex items-center justify-center">

            <div className="relative w-full max-w-2xl">

              <img
                src={laptop}
                alt="Website Preview"
                className="w-[780px] mx-auto drop-shadow-2xl hover:scale-105 transition duration-500"
              />

              {/* Floating Card 1 */}
              <div className="absolute -top-8 left-10 bg-white shadow-xl rounded-xl px-4 py-3 flex items-center gap-3 float">

                <div className="w-10 h-10 bg-cyan-100 flex items-center justify-center rounded-lg">
                  ⚡
                </div>

                <div>
                  <p className="text-sm font-semibold">Fast Performance</p>
                  <p className="text-xs text-gray-500">SEO Friendly</p>
                </div>

              </div>

              {/* Floating Card 2 */}
              <div className="absolute top-16 -right-10 bg-white shadow-xl rounded-xl px-4 py-3 flex items-center gap-3 float">

                <div className="w-10 h-10 bg-cyan-100 flex items-center justify-center rounded-lg">
                  📱
                </div>

                <div>
                  <p className="text-sm font-semibold">Responsive Design</p>
                  <p className="text-xs text-gray-500">Mobile & Desktop</p>
                </div>

              </div>

              {/* Floating Card 3 */}
              <div className="absolute -bottom-20 left-32 bg-white shadow-xl rounded-xl px-4 py-3 flex items-center gap-3 w-[210px] float">

                <div className="w-10 h-10 bg-cyan-100 flex items-center justify-center rounded-lg">
                  🚀
                </div>

                <div>
                  <p className="text-sm font-semibold">Business Growth</p>
                  <p className="text-xs text-gray-500">More Conversions</p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>

  );
}

export default Hero;