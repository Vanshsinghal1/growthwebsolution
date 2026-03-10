import {
  Globe,
  Smartphone,
  Zap,
  Shield,
  Palette,
  TrendingUp,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Custom websites built with modern technologies that perform and scale with your business.",
  },
  {
    icon: Smartphone,
    title: "Website Maintainance",
    description:
     "Regular updates and performance optimization to keep your website running smoothly.",
  },
  {
    icon: Zap,
    title: "Performance",
    description:
      "Lightning-fast load times and optimized user experiences that convert visitors.",
  },
  {
    icon: Shield,
    title: "Security",
    description:
      "Enterprise-grade security to protect your data and your members' information.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Beautiful, intuitive interfaces designed specifically for fitness businesses.",
  },
  {
    icon: TrendingUp,
    title: "Growth Solutions",
    description:
      "Scalable systems that grow with your studio as your business expands.",
  },
];

function Services() {
  return (
    <section id="services" className="py-20 px-4 bg-gray-50">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-16 space-y-4">

          <span className="bg-cyan-100 text-cyan-600 px-4 py-2 rounded-full text-sm font-medium">
            Our Services
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Everything You Need for Digital Success
          </h2>

          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            We provide modern web solutions designed to help businesses grow online and reach more customers.
          </p>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="p-6 border rounded-xl hover:shadow-lg hover:border-cyan-400 transition-all group bg-white"
              >

                <div className="mb-4">

                  <div className="w-12 h-12 rounded-lg bg-cyan-100 group-hover:bg-cyan-200 flex items-center justify-center">

                    <Icon className="w-6 h-6 text-cyan-600" />

                  </div>

                </div>

                <h3 className="font-semibold text-gray-900 mb-2 text-lg">
                  {service.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed">
                  {service.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default Services;